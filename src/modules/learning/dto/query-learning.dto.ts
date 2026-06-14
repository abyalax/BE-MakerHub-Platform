import { Exclude, Expose } from 'class-transformer';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { MetaRequestDto } from '~/common/dto/meta-request.dto';
import { ClassType, ContentStatus } from '~/modules/projects/project.enums';

@Exclude()
export class QueryLearningDto extends MetaRequestDto {
  @Expose()
  @IsOptional()
  @IsString()
  category?: string;

  @Expose()
  @IsOptional()
  @IsEnum(ContentStatus)
  status?: ContentStatus;

  @Expose()
  @IsOptional()
  @IsEnum(ClassType)
  type?: ClassType;
}
