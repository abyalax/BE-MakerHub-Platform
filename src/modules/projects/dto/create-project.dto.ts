import { Exclude, Expose } from 'class-transformer';
import { IsArray, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { ContentAccessType } from '../project.enums';

@Exclude()
export class CreateProjectDto {
  @Expose()
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  title: string;

  @Expose()
  @IsOptional()
  @IsString()
  @MaxLength(280)
  slug?: string;

  @Expose()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  summary?: string;

  @Expose()
  @IsNotEmpty()
  @IsString()
  description: string;

  @Expose()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  objectives?: string[];

  @Expose()
  @IsOptional()
  @IsInt()
  categoryId?: number;

  @Expose()
  @IsOptional()
  @IsUUID()
  coverAssetId?: string;

  @Expose()
  @IsEnum(ContentAccessType)
  accessType: ContentAccessType;

  @Expose()
  @IsNumber()
  price: number;

  @Expose()
  @IsOptional()
  @IsString()
  currency?: string;
}
