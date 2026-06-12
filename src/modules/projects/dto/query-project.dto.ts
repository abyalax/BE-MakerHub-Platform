import { Exclude, Expose, Transform } from 'class-transformer';
import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import { MetaRequestDto } from '~/common/dto/meta-request.dto';
import { ContentStatus } from '../project.enums';

@Exclude()
export class QueryProjectDto extends MetaRequestDto {
  @Expose()
  @IsOptional()
  @IsString()
  category?: string;

  @Expose()
  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  featured?: boolean;
}

@Exclude()
export class AdminQueryProjectDto extends MetaRequestDto {
  @Expose()
  @IsOptional()
  @IsEnum(ContentStatus)
  status?: ContentStatus;
}
