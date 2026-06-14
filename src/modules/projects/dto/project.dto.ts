import { Exclude, Expose, Type } from 'class-transformer';
import { ContentAccessType, ContentStatus, AssetKind, AssetVisibility } from '../project.enums';

@Exclude()
export class MediaObjectDto {
  @Expose() Id?: string;
  @Expose() originalFileName: string;
  @Expose() mimeType: string;
  @Expose() sizeBytes: number;
  @Expose() assetKind: AssetKind;
  @Expose() visibility: AssetVisibility;
  @Expose() publicUrl?: string | null;
}

@Exclude()
export class CategoryDto {
  @Expose() Id?: string;
  @Expose() name: string;
  @Expose() slug: string;
  @Expose() description?: string | null;
}

@Exclude()
export class MentorSummaryDto {
  @Expose() Id?: string;
  @Expose() userId: string;
  @Expose() name: string;
  @Expose() headline?: string | null;
  @Expose() bio?: string | null;
  @Expose() expertise?: string | null;
  @Expose() websiteUrl?: string | null;
  @Expose() isActive: boolean;
}

@Exclude()
export class ProjectLessonDto {
  @Expose() Id?: string;
  @Expose() title: string;
  @Expose() content?: string | null;
  @Expose() isPreview: boolean;
  @Expose() sortOrder: number;
  @Expose() @Type(() => MediaObjectDto) videoAsset?: MediaObjectDto | null;
  @Expose() @Type(() => MediaObjectDto) assets?: MediaObjectDto[];
}

@Exclude()
export class ProjectSectionDto {
  @Expose() Id?: string;
  @Expose() title: string;
  @Expose() sortOrder: number;
  @Expose() @Type(() => ProjectLessonDto) lessons?: ProjectLessonDto[];
}

@Exclude()
export class ProjectDto {
  @Expose() id?: string;
  @Expose() title: string;
  @Expose() slug: string;
  @Expose() summary?: string | null;
  @Expose() description: string;
  @Expose() contentJson?: Record<string, unknown> | null;
  @Expose() tocJson?: Record<string, unknown>[] | null;
  @Expose() objectives: string[];
  @Expose() accessType: ContentAccessType;
  @Expose() status: ContentStatus;
  @Expose() price: string;
  @Expose() currency: string;
  @Expose() publishedAt?: string | null;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
  @Expose() accessLocked: boolean;
  @Expose() coverUrl?: string;
  @Expose() hasLearning: boolean;
  @Expose() learningSlug?: string;
  @Expose() learningCategorySlug?: string;
  @Expose() learningTitle?: string;
  @Expose() @Type(() => CategoryDto) category?: CategoryDto | null;
  @Expose() @Type(() => MentorSummaryDto) mentor: MentorSummaryDto;
  @Expose() @Type(() => MediaObjectDto) coverAsset?: MediaObjectDto | null;
  @Expose() @Type(() => ProjectSectionDto) sections?: ProjectSectionDto[];
}
