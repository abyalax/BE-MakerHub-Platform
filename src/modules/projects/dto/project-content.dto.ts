import { Exclude, Expose } from 'class-transformer';
import { IsBoolean, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { AssetKind, AssetVisibility } from '../project.enums';

@Exclude()
export class SectionDto {
  @Expose() @IsNotEmpty() @IsString() title: string;
  @Expose() @IsOptional() @IsInt() sortOrder?: number;
}

@Exclude()
export class LessonDto {
  @Expose() @IsNotEmpty() @IsString() title: string;
  @Expose() @IsOptional() @IsString() content?: string;
  @Expose() @IsOptional() @IsBoolean() isPreview?: boolean;
  @Expose() @IsOptional() @IsInt() sortOrder?: number;
  @Expose() @IsOptional() @IsInt() videoAssetId?: string;
}

@Exclude()
export class MediaObjectPayloadDto {
  @Expose() @IsOptional() @IsUUID() projectId?: string;
  @Expose() @IsOptional() @IsUUID() lessonId?: string;
  @Expose() @IsOptional() @IsUUID() assignmentId?: string;
  @Expose() @IsNotEmpty() @IsString() objectKey: string;
  @Expose() @IsNotEmpty() @IsString() originalFileName: string;
  @Expose() @IsNotEmpty() @IsString() mimeType: string;
  @Expose() @IsInt() sizeBytes: number;
  @Expose() @IsEnum(AssetKind) assetKind: AssetKind;
  @Expose() @IsEnum(AssetVisibility) visibility: AssetVisibility;
  @Expose() @IsOptional() @IsString() publicUrl?: string;
}

@Exclude()
export class MentorStatusDto {
  @Expose() @IsBoolean() isActive: boolean;
}
