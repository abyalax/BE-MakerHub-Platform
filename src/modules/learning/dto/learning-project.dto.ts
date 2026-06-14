import { Exclude, Expose, Type } from 'class-transformer';
import { IsInt, IsOptional, IsUUID, Min } from 'class-validator';
import { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import { CategoryDto, ProjectDto } from '~/modules/projects/dto/project.dto';

@Exclude()
export class LearningProjectDto {
  @Expose()
  @IsUUID()
  projectId: string;

  @Expose()
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

export class LearningStartProjectDto {
  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  slug: string;

  @Expose()
  summary?: string;

  @Expose()
  description?: string;

  @Expose()
  accessType: string;

  @Expose()
  coverUrl?: string | null;
}

export class LearningPublicListDto {
  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  slug: string;

  @Expose()
  description: string;

  @Expose()
  classType: string;

  @Expose()
  price: number;

  @Expose()
  currency: string;

  @Expose()
  coverUrl?: string | null;

  @Expose()
  projectCount: number;

  @Expose()
  @Type(() => CategoryDto)
  category?: CategoryDto;

  @Expose()
  @Type(() => MentorProfile)
  mentor?: MentorProfile;

  @Expose()
  @Type(() => LearningStartProjectDto)
  startProject?: LearningStartProjectDto | null;

  @Expose()
  @Type(() => ProjectDto)
  projects: ProjectDto[];
}
