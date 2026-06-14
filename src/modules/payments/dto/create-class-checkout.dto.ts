import { Exclude, Expose } from 'class-transformer';
import { IsUUID } from 'class-validator';

@Exclude()
export class CreateClassCheckoutDto {
  @Expose()
  @IsUUID()
  classId: string;
}
