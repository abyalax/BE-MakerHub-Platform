import { Logger, Module, ValidationPipe } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_PIPE } from '@nestjs/core';
import { BullModule } from '@nestjs/bullmq';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { GracefulShutdownModule } from 'nestjs-graceful-shutdown';
import { TerminusModule } from '@nestjs/terminus';
import { ScheduleModule } from '@nestjs/schedule';
import { AppController } from './app.controller';
import { GlobalExceptionFilter } from './common/filters/global.filter';
import { LoggerModule } from './common/logger/logger.module';
import { ConfigModule } from './infrastructure/config/config.module';
import { CONFIG_SERVICE, ConfigService } from './infrastructure/config/config.provider';
import { closeConnection } from './infrastructure/database/database.provider';
import { RedisModule } from './infrastructure/redis/redis.module';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/users/user.module';
import { RolePermissionModule } from './modules/role-permissions/role-permission.module';
import { StorageModule } from './infrastructure/storage/storage.module';
import { EmailModule } from './infrastructure/email/email.module';
import { QueueModule } from './infrastructure/queue/queue.module';
import { QrModule } from './modules/qr-code/qr-code.module';
import { NotificationModule } from './modules/notifications/notification.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { RedisOptions } from 'ioredis';
import { LearningModule } from './modules/learning/learning.module';
import { PaymentModule } from './modules/payments/payment.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { EnrollmentsModule } from './modules/enrollments/enrollments.module';

const gracefulShutdownImports =
  process.env.NODE_ENV === 'test'
    ? []
    : [
        GracefulShutdownModule.forRoot({
          cleanup: async (_, signal) => {
            const logger = new Logger('GracefulShutdown');
            logger.log(`Shutting down gracefully due to signal: ${signal}`);
            await closeConnection();
            logger.log('Database connection closed.');
          },
          gracefulShutdownTimeout: Number(process.env.GRACEFUL_SHUTDOWN_TIMEOUT ?? 10000),
          keepNodeProcessAlive: true,
        }),
      ];

@Module({
  imports: [
    ConfigModule,
    LoggerModule,
    ThrottlerModule.forRootAsync({
      inject: [CONFIG_SERVICE],
      useFactory: (configService: ConfigService) => ({
        throttlers: [
          {
            ttl: configService.get('RATE_LIMIT_WINDOW_MS'),
            limit: configService.get('RATE_LIMIT_MAX_REQUESTS'),
          },
        ],
      }),
    }),
    TerminusModule,
    ScheduleModule.forRoot(),
    BullModule.forRootAsync({
      inject: [CONFIG_SERVICE],
      useFactory: (configService: ConfigService) => ({
        connection: {
          host: configService.get('REDIS_HOST'),
          port: configService.get('REDIS_PORT'),
          password: configService.get('REDIS_PASSWORD'),
          retryStrategy: process.env.NODE_ENV === 'test' ? () => null : undefined,
          enableOfflineQueue: process.env.NODE_ENV === 'test' ? false : undefined,
          maxRetriesPerRequest: process.env.NODE_ENV === 'test' ? 0 : undefined,
        },
      }),
    }),
    RedisModule.forRootAsync({
      useFactory: (configService) => {
        const config = configService as ConfigService;
        return {
          host: config.get('REDIS_HOST'),
          port: config.get('REDIS_PORT'),
          password: config.get('REDIS_PASSWORD'),
        } as RedisOptions;
      },
      inject: [CONFIG_SERVICE],
    }),
    ...gracefulShutdownImports,
    AuthModule,
    UserModule,
    RolePermissionModule,
    StorageModule,
    EmailModule,
    QueueModule,
    QrModule,
    NotificationModule,
    ProjectsModule,
    LearningModule,
    PaymentModule,
    DashboardModule,
    EnrollmentsModule,
  ],
  controllers: [AppController],
  providers: [
    ...(process.env.NODE_ENV === 'test'
      ? []
      : [
          {
            provide: APP_GUARD,
            useClass: ThrottlerGuard,
          },
        ]),
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
        transformOptions: {
          excludeExtraneousValues: true,
          enableImplicitConversion: true,
        },
      }),
    },
  ],
})
export class AppModule {}
