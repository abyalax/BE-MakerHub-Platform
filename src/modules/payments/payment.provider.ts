import type { DataSource } from 'typeorm';
import { REPOSITORY } from '~/common/constants/database';
import { PostgreeConnection } from '~/infrastructure/database/database.provider';
import { Transaction } from './entities/transaction.entity';
import { Payment } from './entities/payment.entity';
import { PaymentExpiryCron } from './payment-expiry.cron';
import { PaymentWebhookProcessor } from './processors/payment-webhook.processor';
import { PaymentExpiryProcessor } from './processors/payment-expiry.processor';
import { PaymentHealthIndicator } from './payment.health';
import { CONFIG_SERVICE, ConfigService } from '~/infrastructure/config/config.provider';
import { PaymentService } from './payment.service';
import { Order } from '../orders/entities/order.entity';
import { LearningClass } from '../learning/entities/learning.entity';
import { Entitlement } from '../entitlements/entities/entitlement.entity';
import { Enrollment } from '../enrollments/entities/enrollment.entity';

export const paymentProvider = [
  PaymentService,
  PaymentWebhookProcessor,
  PaymentExpiryProcessor,
  PaymentExpiryCron,
  PaymentHealthIndicator,
  {
    provide: 'XENDIT_SECRET_KEY',
    inject: [CONFIG_SERVICE],
    useFactory: (config: ConfigService) => config.get('XENDIT_SECRET_KEY'),
  },
  {
    provide: REPOSITORY.TRANSACTION,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Transaction),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.PAYMENT,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Payment),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.ORDER,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Order),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.LEARNING_CLASS,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(LearningClass),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.ENTITLEMENT,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Entitlement),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.ENROLLMENT,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Enrollment),
    inject: [PostgreeConnection.provide],
  },
];
