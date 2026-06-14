import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ScheduleModule } from '@nestjs/schedule';
import { TerminusModule } from '@nestjs/terminus';
import { JwtModule } from '@nestjs/jwt';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { EmailModule } from '~/infrastructure/email/email.module';
import { PAYMENT_QUEUE } from './payment.constant';
import { PaymentHealthIndicator } from './payment.health';
import { ConfigModule } from '~/infrastructure/config/config.module';
import { paymentProvider } from './payment.provider';
import { DatabaseModule } from '~/infrastructure/database/database.module';
import { DashboardModule } from '../dashboard/dashboard.module';
import { NotificationModule } from '../notifications/notification.module';
import { CONFIG_SERVICE, ConfigService } from '~/infrastructure/config/config.provider';

@Module({
  imports: [
    ConfigModule,
    EmailModule,
    NotificationModule,
    DatabaseModule,
    TerminusModule,
    ScheduleModule.forRoot(),
    BullModule.registerQueue({ name: PAYMENT_QUEUE }),
    JwtModule.registerAsync({
      inject: [CONFIG_SERVICE],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET'),
        privateKey: configService.get('JWT_PRIVATE_KEY'),
        publicKey: configService.get('JWT_PUBLIC_KEY'),
      }),
    }),
    DashboardModule,
  ],
  controllers: [PaymentController],
  providers: paymentProvider,
  exports: [PaymentService, PaymentHealthIndicator],
})
export class PaymentModule {}
