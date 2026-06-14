# D:\typescript\makerhub\be\src\common\dto\filter-periode.dto.ts
```ts
import { Exclude, Expose, Type } from 'class-transformer';
import { IsOptional, IsNumber, IsDateString } from 'class-validator';
@Exclude()
export class FilterPeriodeDto {
  @Expose()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  year?: number;
  @Expose()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  month?: number;
  @Expose()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  week?: number;
  @Expose()
  @IsOptional()
  @IsDateString()
  start?: string;
  @Expose()
  @IsOptional()
  @IsDateString()
  end?: string;
}
```

# D:\typescript\makerhub\be\src\common\dto\meta-request.dto.ts
```ts
import { Exclude, Expose, Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
@Exclude()
export class MetaRequestDto {
  @Expose()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  public page?: number;
  @Expose()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  public limit?: number;
  @Expose()
  @IsOptional()
  @IsString()
  public sort_by?: string;
  @Expose()
  @IsOptional()
  @IsEnum(['ASC', 'DESC'])
  public sort_order?: 'ASC' | 'DESC';
  @Expose()
  @IsOptional()
  @IsString()
  public search?: string;
}
```

# D:\typescript\makerhub\be\src\common\dto\uuid.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsString, IsUUID } from 'class-validator';
@Exclude()
export class UUIDDto {
  @Expose()
  @IsString()
  @IsUUID()
  id: string;
}
```

# D:\typescript\makerhub\be\src\infrastructure\storage\dto\presigned-url.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsString, IsOptional, IsNumber, IsEnum } from 'class-validator';
import { AssetKind } from '~/modules/projects/project.enums';
export enum EAccessType {
  PUBLIC = 'public',
  PRIVATE = 'private',
}
@Exclude()
export class PresignedUrlDto {
  @Expose()
  @IsString()
  filename: string;
  @Expose()
  @IsString()
  mimeType: string;
  @Expose()
  @IsOptional()
  @IsNumber()
  size?: number;
  @Expose()
  @IsOptional()
  @IsString()
  bucket?: string;
  @Expose()
  @IsOptional()
  @IsEnum(EAccessType)
  accessType?: EAccessType = EAccessType.PRIVATE;
  @Expose()
  @IsOptional()
  @IsEnum(AssetKind)
  assetKind?: AssetKind = AssetKind.IMAGE;
}
```

# D:\typescript\makerhub\be\src\infrastructure\storage\dto\storage.dto.ts
```ts
import { IsString, IsOptional, IsEnum, MaxLength } from 'class-validator';
export enum BucketType {
  DOCUMENTS = 'documents',
  IMAGES = 'images',
  BACKUPS = 'backups',
  VIDEOS = 'videos',
}
/**
 * DTO for file upload response
 */
export class UploadResponseDto {
  filename: string;
  bucket: string;
  size: number;
  url: string;
  duration: number;
}
/**
 * DTO for file metadata response
 */
export class FileMetadataDto {
  bucket: string;
  filename: string;
  size: number;
  contentType: string;
  etag: string;
  uploadedAt: Date;
  lastModified: Date;
}
/**
 * DTO for file list response
 */
export class FileListResponseDto {
  success: boolean;
  data: {
    bucket: string;
    count: number;
    files: Array<{
      name: string;
      size: number;
      lastModified: Date;
    }>;
  };
  error?: string;
}
/**
 * DTO for presigned URL response
 */
export class PresignedUrlResponseDto {
  success: boolean;
  data: {
    url: string;
    expirySeconds: number;
  };
  error?: string;
}
/**
 * DTO for bucket statistics response
 */
export class BucketStatsResponseDto {
  success: boolean;
  data: {
    bucket: string;
    objectCount: number;
    totalSize: number;
    objects: Array<{
      name: string;
      size: number;
      lastModified: Date;
    }>;
  };
  error?: string;
}
/**
 * DTO for copy file request
 */
export class CopyFileDto {
  @IsString()
  @IsEnum(BucketType)
  source: string;
  @IsString()
  @MaxLength(255)
  sourceFile: string;
  @IsString()
  @IsEnum(BucketType)
  destination: string;
  @IsOptional()
  @IsString()
  @MaxLength(255)
  destFile?: string;
}
/**
 * DTO for health check response
 */
export class HealthResponseDto {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  minio: {
    connected: boolean;
    endpoint: string;
    port: number;
    buckets: string[];
    latency: string;
  };
  metrics: {
    uploads: number;
    downloads: number;
    failedUploads: number;
    totalUploadedSize: string;
    successRate: string;
  };
}
```

# D:\typescript\makerhub\be\src\modules\auth\dto\sign-in.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsEmail, IsString } from 'class-validator';
@Exclude()
export class SignInDto {
  @Expose()
  @IsEmail()
  email: string;
  @Expose()
  @IsString()
  password: string;
}
```

# D:\typescript\makerhub\be\src\modules\auth\dto\sign-up.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsEmail, IsIn, IsOptional, IsString, Matches, MinLength } from 'class-validator';
@Exclude()
export class SignUpDto {
  @Expose()
  @IsString()
  name: string;
  @Expose()
  @IsEmail()
  email: string;
  @Expose()
  @IsString()
  @MinLength(6, { message: 'Password minimal 6 karakter' })
  @Matches(/[a-z]/, { message: 'Password harus mengandung huruf kecil' })
  @Matches(/[A-Z]/, { message: 'Password harus mengandung huruf kapital' })
  @Matches(/\d/, { message: 'Password harus mengandung angka' })
  @Matches(/[^A-Za-z0-9]/, { message: 'Password harus mengandung simbol' })
  password: string;
  @Expose()
  @IsOptional()
  @IsIn(['mentor', 'student'])
  role?: 'mentor' | 'student';
}
```

# D:\typescript\makerhub\be\src\modules\dashboard\dto\query-dashboard.dto.ts
```ts
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import { IsDateString, IsOptional, IsObject, ValidateNested } from 'class-validator';
@Exclude()
export class DateRangeDto {
  @Expose()
  @IsOptional()
  @IsDateString()
  start?: string;
  @Expose()
  @IsOptional()
  @IsDateString()
  end?: string;
}
@Exclude()
export class QueryDashboardDto {
  @Expose()
  @IsOptional()
  @IsDateString()
  startDate?: string;
  @Expose()
  @IsOptional()
  @IsDateString()
  endDate?: string;
  @Expose()
  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => DateRangeDto)
  dateRange?: DateRangeDto;
  @Expose()
  @IsOptional()
  @Transform(({ value }) => {
    // Handle case where a single date string is passed as 'date' parameter
    if (typeof value === 'string') return value;
    return undefined;
  })
  date?: string;
}
```

# D:\typescript\makerhub\be\src\modules\learning\dto\create-learning.dto.ts
```ts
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
```

# D:\typescript\makerhub\be\src\modules\learning\dto\learning-project.dto.ts
```ts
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
```

# D:\typescript\makerhub\be\src\modules\learning\dto\query-learning.dto.ts
```ts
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
```

# D:\typescript\makerhub\be\src\modules\learning\dto\update-learning.dto.ts
```ts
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
```

# D:\typescript\makerhub\be\src\modules\orders\dto\create-order.dto.ts
```ts
import { Exclude, Expose, Type } from 'class-transformer';
import { IsArray, IsEnum, IsInt, IsOptional, IsString, IsUUID, MaxLength, ValidateNested, ArrayMinSize, Min } from 'class-validator';
import { EwalletType, PaymentMethod } from '~/modules/payments/payment.enum';
@Exclude()
export class CreateOrderItemDto {
  @Expose()
  @IsUUID()
  ticketId: string;
  @Expose()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  quantity: number;
}
@Exclude()
export class CreateOrderDto {
  @Expose()
  @IsOptional()
  @IsUUID()
  eventId?: string;
  @Expose()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];
  @Expose()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
  @Expose()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  successRedirectUrl?: string;
  @Expose()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  failureRedirectUrl?: string;
  @Expose()
  @IsOptional()
  @IsEnum(PaymentMethod)
  paymentMethod?: PaymentMethod;
  @Expose()
  @IsOptional()
  @IsEnum(EwalletType)
  ewalletType?: EwalletType;
}
```

# D:\typescript\makerhub\be\src\modules\orders\dto\order-response.dto.ts
```ts
import { Expose, Type } from 'class-transformer';
import { OrderStatus } from '~/common/constants/order-status.enum';
export class GeneratedTicketResponseDto {
  @Expose()
  id: string;
  @Expose()
  qrCodeUrl: string;
  @Expose()
  pdfUrl: string;
  @Expose()
  isUsed: boolean;
  @Expose()
  issuedAt: Date;
}
export class OrderItemResponseDto {
  @Expose()
  id: string;
  @Expose()
  ticketId: string;
  @Expose()
  ticketName?: string;
  @Expose()
  quantity: number;
  @Expose()
  price: number;
  @Expose()
  subtotal: number;
  @Expose()
  @Type(() => GeneratedTicketResponseDto)
  generatedTickets?: GeneratedTicketResponseDto[];
}
export class OrderPaymentResponseDto {
  @Expose()
  id: string;
  @Expose()
  externalId: string;
  @Expose()
  status: string;
  @Expose()
  amount: number;
  @Expose()
  paymentMethod: string;
  @Expose()
  paymentUrl?: string | null;
  @Expose()
  paidAt?: Date | null;
  @Expose()
  expiresAt?: Date | null;
}
export class OrderResponseDto {
  @Expose()
  id: string;
  @Expose()
  userId: string;
  @Expose()
  totalAmount: number;
  @Expose()
  status: OrderStatus;
  @Expose()
  expiredAt?: Date | null;
  @Expose()
  createdAt?: Date;
  @Expose()
  updatedAt?: Date;
  @Expose()
  @Type(() => OrderItemResponseDto)
  items: OrderItemResponseDto[];
  @Expose()
  @Type(() => OrderPaymentResponseDto)
  payment?: OrderPaymentResponseDto | null;
}
```

# D:\typescript\makerhub\be\src\modules\orders\dto\order-status-response.dto.ts
```ts
import { Expose } from 'class-transformer';
import { OrderStatus } from '~/common/constants/order-status.enum';
export class OrderStatusResponseDto {
  @Expose()
  orderId: string;
  @Expose()
  status: OrderStatus;
  @Expose()
  paymentStatus?: string | null;
  @Expose()
  paymentUrl?: string | null;
  @Expose()
  expiredAt?: Date | null;
}
```

# D:\typescript\makerhub\be\src\modules\orders\dto\query-user-orders.dto.ts
```ts
import { Exclude } from 'class-transformer';
import { MetaRequestDto } from '~/common/dto/meta-request.dto';
@Exclude()
export class QueryUserOrdersDto extends MetaRequestDto {}
```

# D:\typescript\makerhub\be\src\modules\payments\dto\create-class-checkout.dto.ts
```ts
import { IsUUID } from 'class-validator';
export class CreateClassCheckoutDto {
  @IsUUID()
  classId: string;
}
```

# D:\typescript\makerhub\be\src\modules\payments\dto\create-ewallet.dto.ts
```ts
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';
import { EwalletType } from '../payment.enum';
import { Exclude, Expose } from 'class-transformer';
@Exclude()
export class CreateEwalletDto {
  @Expose()
  @IsString()
  @IsNotEmpty()
  referenceId: string;
  @Expose()
  @IsEnum(EwalletType)
  channelCode: EwalletType;
  @Expose()
  @IsNumber()
  @IsPositive()
  amount: number;
  @Expose()
  @IsString()
  @IsNotEmpty()
  currency: string;
  @Expose()
  @IsOptional()
  channelProperties?: {
    successReturnUrl?: string;
    failureReturnUrl?: string;
    cancelReturnUrl?: string;
    pendingReturnUrl?: string;
    mobileNumber?: string;
    cashtag?: string;
  };
}
```

# D:\typescript\makerhub\be\src\modules\payments\dto\create-invoice.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';
@Exclude()
export class CreateInvoiceDto {
  @Expose()
  @IsString()
  @IsNotEmpty()
  externalId: string;
  @Expose()
  @IsNumber()
  @IsPositive()
  amount: number;
  @Expose()
  @IsEmail()
  payerEmail: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  description: string;
  @Expose()
  @IsOptional()
  @IsString()
  currency?: string;
  @Expose()
  @IsOptional()
  @IsString()
  successRedirectUrl?: string;
  @Expose()
  @IsOptional()
  @IsString()
  failureRedirectUrl?: string;
}
```

# D:\typescript\makerhub\be\src\modules\payments\dto\create-qris.dto.ts
```ts
import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';
export class CreateQrisDto {
  @IsString()
  @IsNotEmpty()
  referenceId: string;
  @IsNumber()
  @IsPositive()
  amount: number;
  @IsOptional()
  @IsString()
  currency?: string;
}
```

# D:\typescript\makerhub\be\src\modules\payments\dto\create-virtual-account.dto.ts
```ts
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';
import { VirtualAccountBank } from '../payment.enum';
export class CreateVirtualAccountDto {
  @IsString()
  @IsNotEmpty()
  externalId: string;
  @IsEnum(VirtualAccountBank)
  bankCode: VirtualAccountBank;
  @IsString()
  @IsNotEmpty()
  name: string;
  @IsNumber()
  @IsPositive()
  expectedAmount: number;
  @IsOptional()
  @IsString()
  description?: string;
}
```

# D:\typescript\makerhub\be\src\modules\payments\dto\xendit-ewallet-webhook.dto.ts
```ts
import { Exclude, Expose, Type } from 'class-transformer';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
@Exclude()
export class XenditEwalletWebhookDataDto {
  @Expose()
  @IsString()
  @IsNotEmpty()
  id: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  reference_id: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  status: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  currency: string;
  @Expose()
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  charge_amount: number;
  @Expose()
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  capture_amount: number;
  @Expose()
  @IsString()
  @IsNotEmpty()
  checkout_method: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  channel_code: string;
  @Expose()
  @IsOptional()
  channel_properties?: Record<string, string>;
  @Expose()
  @IsOptional()
  actions?: Record<string, string>;
  @Expose()
  @Type(() => Boolean)
  @IsBoolean()
  @IsOptional()
  is_redirect_required?: boolean;
  @Expose()
  @IsString()
  @IsOptional()
  failure_code?: string;
  @Expose()
  @IsString()
  @IsOptional()
  created?: string;
  @Expose()
  @IsString()
  @IsOptional()
  updated?: string;
}
@Exclude()
export class XenditEwalletWebhookDto {
  @Expose()
  @IsString()
  @IsOptional()
  event?: string;
  @Expose()
  @ValidateNested()
  @Type(() => XenditEwalletWebhookDataDto)
  data: XenditEwalletWebhookDataDto;
}
```

# D:\typescript\makerhub\be\src\modules\payments\dto\xendit-invoice-webhook.dto.ts
```ts
import { Exclude, Expose, Type } from 'class-transformer';
import { IsString, IsNumber, IsOptional, IsNotEmpty } from 'class-validator';
@Exclude()
export class XenditInvoiceWebhookDto {
  @Expose()
  @IsString()
  @IsNotEmpty()
  id: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  external_id: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  status: string;
  @Expose()
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  amount: number;
  @Expose()
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  paid_amount?: number;
  @Expose()
  @IsString()
  @IsOptional()
  paid_at?: string;
  @Expose()
  @IsString()
  @IsOptional()
  payment_method?: string;
  @Expose()
  @IsString()
  @IsOptional()
  payment_channel?: string;
  @Expose()
  @IsString()
  @IsOptional()
  payer_email?: string;
  @Expose()
  @IsString()
  @IsOptional()
  description?: string;
}
```

# D:\typescript\makerhub\be\src\modules\payments\dto\xendit-qris-webhook.dto.ts
```ts
import { Exclude, Expose, Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
@Exclude()
export class XenditQrisWebhookDataDto {
  @Expose()
  @IsString()
  @IsNotEmpty()
  id: string;
  @Expose()
  @IsString()
  @IsOptional()
  qr_id?: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  reference_id: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  status: string;
  @Expose()
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  amount: number;
  @Expose()
  @IsString()
  @IsOptional()
  qr_string?: string;
  @Expose()
  @IsString()
  @IsOptional()
  expires_at?: string;
  @Expose()
  @IsString()
  @IsOptional()
  created?: string;
  @Expose()
  @IsString()
  @IsOptional()
  channel_code?: string;
  @Expose()
  @IsOptional()
  payment_detail?: {
    receipt_id?: string;
    source?: string;
  };
}
@Exclude()
export class XenditQrisWebhookDto {
  @Expose()
  @IsString()
  @IsOptional()
  event?: string;
  @Expose()
  @ValidateNested()
  @Type(() => XenditQrisWebhookDataDto)
  data: XenditQrisWebhookDataDto;
}
```

# D:\typescript\makerhub\be\src\modules\payments\dto\xendit-virtual-account-webhook.dto.ts
```ts
import { Exclude, Expose, Type } from 'class-transformer';
import { IsString, IsNumber, IsNotEmpty } from 'class-validator';
@Exclude()
export class XenditVirtualAccountWebhookDto {
  @Expose()
  @IsString()
  @IsNotEmpty()
  id: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  external_id: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  bank_code: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  account_number: string;
  @Expose()
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  amount: number;
  @Expose()
  @IsString()
  @IsNotEmpty()
  transaction_timestamp: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  merchant_code: string;
  @Expose()
  @IsString()
  @IsNotEmpty()
  payment_id: string;
}
```

# D:\typescript\makerhub\be\src\modules\projects\dto\create-project.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsArray, IsEnum, IsInt, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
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
  @MaxLength(500)
  summary?: string;
  @Expose()
  @IsNotEmpty()
  @IsString()
  description: string;
  @Expose()
  @IsOptional()
  @IsObject()
  contentJson?: Record<string, unknown>;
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
```

# D:\typescript\makerhub\be\src\modules\projects\dto\project.dto.ts
```ts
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
```

# D:\typescript\makerhub\be\src\modules\projects\dto\project-content.dto.ts
```ts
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
```

# D:\typescript\makerhub\be\src\modules\projects\dto\query-project.dto.ts
```ts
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
```

# D:\typescript\makerhub\be\src\modules\projects\dto\update-project.dto.ts
```ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateProjectDto } from './create-project.dto';
export class UpdateProjectDto extends PartialType(CreateProjectDto) {}
```

# D:\typescript\makerhub\be\src\modules\qr-code\dto\generate-qr.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsUUID } from 'class-validator';
@Exclude()
export class GenerateQrDto {
  @Expose()
  @IsUUID()
  ticketId: string;
  @Expose()
  @IsUUID()
  eventId: string;
}
```

# D:\typescript\makerhub\be\src\modules\qr-code\dto\revoke-qr.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsString } from 'class-validator';
@Exclude()
export class RevokeQrDto {
  @Expose()
  @IsString()
  qrCode: string;
}
```

# D:\typescript\makerhub\be\src\modules\role-permissions\dto\create-role-permission.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsArray, IsString } from 'class-validator';
@Exclude()
export class CreateRoleDto {
  @Expose()
  @IsString()
  name: string;
  @Expose()
  @IsArray()
  permissionIds?: number[];
}
```

# D:\typescript\makerhub\be\src\modules\role-permissions\dto\permission.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsNumber, IsString } from 'class-validator';
@Exclude()
export class PermissionsDto {
  @Expose()
  @IsNumber()
  id: number;
  @Expose()
  @IsString()
  key: string;
  @Expose()
  @IsString()
  name: string;
}
```

# D:\typescript\makerhub\be\src\modules\role-permissions\dto\query-role-permission.dto.ts
```ts
import { Exclude } from 'class-transformer';
import { MetaRequestDto } from '~/common/dto/meta-request.dto';
@Exclude()
export class QueryRolePermissionDto extends MetaRequestDto {}
```

# D:\typescript\makerhub\be\src\modules\role-permissions\dto\role-permission.dto.ts
```ts
import { Exclude, Expose, Type } from 'class-transformer';
import { TransformRelation } from '~/common/decorators/transform-relations.decorator';
import { RolePermission } from '../entities/role-permissions.entity';
import { UserDto } from '~/modules/users/dto/user.dto';
import { PermissionsDto } from './permission.dto';
@Exclude()
export class RoleDto {
  @Expose()
  id: number;
  @Expose()
  name: string;
  @Expose()
  @TransformRelation('rolePermissions', (rp: RolePermission) => rp.permission)
  permissions: PermissionsDto[];
  @Exclude()
  @Type(() => UserDto)
  users: UserDto[];
}
```

# D:\typescript\makerhub\be\src\modules\role-permissions\dto\update-role-permission.dto.ts
```ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateRoleDto } from './create-role-permission.dto';
export class UpdateRoleDto extends PartialType(CreateRoleDto) {}
```

# D:\typescript\makerhub\be\src\modules\users\dto\create-user.dto.ts
```ts
import { Exclude, Expose } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, Matches, MinLength } from 'class-validator';
@Exclude()
export class CreateUserDto {
  @Expose()
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  @IsString()
  name: string;
  @Expose()
  @IsNotEmpty({ message: 'Email tidak boleh kosong' })
  @IsEmail({}, { message: 'Format email tidak valid' })
  email: string;
  @Expose()
  @IsNotEmpty({ message: 'Password tidak boleh kosong' })
  @IsString()
  @MinLength(6, { message: 'Password minimal 6 karakter' })
  @Matches(/[a-z]/, { message: 'Password harus mengandung huruf kecil' })
  @Matches(/[A-Z]/, { message: 'Password harus mengandung huruf kapital' })
  @Matches(/\d/, { message: 'Password harus mengandung angka' })
  @Matches(/[^A-Za-z0-9]/, { message: 'Password harus mengandung simbol' })
  password: string;
}
```

# D:\typescript\makerhub\be\src\modules\users\dto\query-user.dto.ts
```ts
import { Exclude } from 'class-transformer';
import { MetaRequestDto } from '~/common/dto/meta-request.dto';
@Exclude()
export class QueryUserDto extends MetaRequestDto {}
```

# D:\typescript\makerhub\be\src\modules\users\dto\update-user.dto.ts
```ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
export class UpdateUserDto extends PartialType(CreateUserDto) {}
```

# D:\typescript\makerhub\be\src\modules\users\dto\user.dto.ts
```ts
import { Exclude, Expose, Type } from 'class-transformer';
import { IsArray, IsOptional, IsString } from 'class-validator';
import { RoleDto } from '~/modules/role-permissions/dto/role-permission.dto';
@Exclude()
export class UserDto {
  @Expose()
  @IsString()
  id: string;
  @Expose()
  @IsString()
  name: string;
  @Expose()
  @IsString()
  email: string;
  @Exclude()
  @IsOptional()
  @IsString()
  password?: string;
  @Expose()
  @IsArray()
  @Type(() => RoleDto)
  roles: RoleDto[];
  @Exclude()
  @IsString()
  @IsOptional()
  createdAt?: string;
  @Exclude()
  @IsString()
  @IsOptional()
  updatedAt?: string;
}
```

