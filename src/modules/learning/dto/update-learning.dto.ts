import { PartialType } from '@nestjs/mapped-types';
import { Expose } from 'class-transformer';
import { IsEnum, IsOptional } from 'class-validator';
import { ContentStatus } from '~/modules/projects/project.enums';
import { CreateLearningDto } from './create-learning.dto';

export class UpdateLearningDto extends PartialType(CreateLearningDto) {
  @Expose()
  @IsOptional()
  @IsEnum(ContentStatus)
  status?: ContentStatus;
}
