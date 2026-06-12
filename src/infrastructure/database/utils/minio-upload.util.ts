import { Client } from 'minio';
import fs from 'node:fs';
import path from 'node:path';
import { PinoLogger } from 'nestjs-pino';
import { mockMediaObjects } from '../mock/media-objects.mock';

export interface MinioUploadConfig {
  endpoint: string;
  port: number;
  useSSL: boolean;
  accessKey: string;
  secretKey: string;
  region: string;
}

/**
 * Utility for uploading files to MinIO during database seeding
 */
export class MinioUploadUtil {
  private readonly client: Client;
  private readonly logger = new PinoLogger({});

  constructor(private readonly config: MinioUploadConfig) {
    this.client = new Client({
      endPoint: config.endpoint,
      port: config.port,
      useSSL: config.useSSL,
      accessKey: config.accessKey,
      secretKey: config.secretKey,
      region: config.region,
    });
  }

  /**
   * Upload single file to MinIO bucket
   */
  async uploadFile(
    bucketName: string,
    objectKey: string,
    filePath: string,
    mimeType?: string,
  ): Promise<{ success: boolean; error?: string; size?: number }> {
    try {
      if (!fs.existsSync(filePath)) {
        const error = `File not found: ${filePath}`;
        this.logger.error(error);
        return { success: false, error };
      }

      // Ensure bucket exists
      const bucketExists = await this.client.bucketExists(bucketName);
      if (!bucketExists) {
        await this.client.makeBucket(bucketName, this.config.region);
        this.logger.info(`Bucket created: ${bucketName}`);
      }

      // Get file stats
      const fileStats = fs.statSync(filePath);
      const fileStream = fs.createReadStream(filePath);

      // Upload file
      const metaData = mimeType ? { 'Content-Type': mimeType } : undefined;
      await this.client.putObject(bucketName, objectKey, fileStream, fileStats.size, metaData);

      this.logger.info(`File uploaded successfully: ${bucketName}/${objectKey} (${fileStats.size} bytes)`);
      return { success: true, size: fileStats.size };
    } catch (error: unknown) {
      const errorMessage = `Failed to upload ${objectKey}: ${(error as Error).message}`;
      this.logger.error(errorMessage, error);
      return { success: false, error: errorMessage };
    }
  }

  /**
   * Dynamically uploads mock media object images avoiding duplicate files handling
   */
  async uploadMockMediaObjects(): Promise<void> {
    // Path directed to: D:\typescript\makerhub\be\assets
    const assetsPath = path.join(__dirname, '../../../../assets');
    const bucketName = 'images-public';

    // Filter duplicate objectKeys using Map to ensure absolute unique upload operations
    const uniqueUploadsMap = new Map<string, { objectKey: string; mimeType: string }>();

    for (const media of mockMediaObjects) {
      if (media.objectKey && media.mimeType && !uniqueUploadsMap.has(media.objectKey as string)) {
        const objectKey = media.objectKey as string;
        const mimeType = media.mimeType as string;
        uniqueUploadsMap.set(objectKey, {
          objectKey: objectKey,
          mimeType: mimeType,
        });
      }
    }

    const uploads = Array.from(uniqueUploadsMap.values()).map((item) => ({
      objectKey: item.objectKey,
      filePath: path.join(assetsPath, item.objectKey),
      mimeType: item.mimeType,
    }));

    console.log('Uploading unique seed media objects to MinIO...');

    for (const upload of uploads) {
      const result = await this.uploadFile(bucketName, upload.objectKey, upload.filePath, upload.mimeType);
      if (result.success) {
        console.log(`  Uploaded: ${upload.objectKey} (${result.size} bytes)`);
      } else {
        console.error(`  Failed: ${upload.objectKey} - ${result.error}`);
      }
    }

    console.log('Seed media objects upload task completed');
  }
}
