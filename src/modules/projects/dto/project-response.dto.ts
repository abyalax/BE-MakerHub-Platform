import { Exclude, Expose, Type } from 'class-transformer';
import { ContentAccessType } from '../project.enums';

@Exclude()
export class ProjectListCategoryDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  slug: string;
}

@Exclude()
export class ProjectListMentorDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  headline?: string | null;
}

@Exclude()
export class ProjectListDto {
  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  slug: string;

  @Expose()
  summary?: string | null;

  @Expose()
  description?: string | null;

  @Expose()
  contentJson?: Record<string, unknown> | null;

  @Expose()
  tocJson?: Record<string, unknown>[] | null;

  @Expose()
  accessType: ContentAccessType;

  @Expose()
  price: number;

  @Expose()
  currency: string;

  @Expose()
  publishedAt?: Date | null;

  @Expose()
  coverUrl?: string | null;

  @Expose()
  @Type(() => ProjectListCategoryDto)
  category?: ProjectListCategoryDto | null;

  @Expose()
  @Type(() => ProjectListMentorDto)
  mentor?: ProjectListMentorDto | null;
}
