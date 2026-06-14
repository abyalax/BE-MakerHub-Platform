import { Exclude, Expose, Type } from 'class-transformer';
import { IsArray, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength, ValidateNested } from 'class-validator';
import { ClassType } from '~/modules/projects/project.enums';
import { LearningProjectDto } from './learning-project.dto';

@Exclude()
export class CreateLearningDto {
  @Expose()
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  title: string;

  @Expose()
  @IsNotEmpty()
  @IsString()
  description: string;

  @Expose()
  @IsInt()
  categoryId: number;

  @Expose()
  @IsOptional()
  @IsUUID()
  coverAssetId?: string;

  @Expose()
  @IsOptional()
  @IsEnum(ClassType)
  classType?: ClassType;

  @Expose()
  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  projectIds?: string[];

  @Expose()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LearningProjectDto)
  projects?: LearningProjectDto[];
}
