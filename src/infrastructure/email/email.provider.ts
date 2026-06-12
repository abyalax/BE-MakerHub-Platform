import { Provider } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { CONFIG_SERVICE, ConfigService } from '../config/config.provider';
import { CONFIG_PROVIDER } from '~/common/constants/provider';
import { EmailService } from './email.service';
import { MailPitHealthIndicator } from './email.health';
import { EmailProcessor } from './email.processor';

export const emailProvider: Provider[] = [
  PinoLogger,
  EmailService,
  MailPitHealthIndicator,
  EmailProcessor,
  {
    inject: [CONFIG_SERVICE],
    provide: CONFIG_PROVIDER.EMAIL,
    useFactory: (configService: ConfigService) => ({
      host: configService.get('MAILPIT_HOST'),
      port: Number.parseInt(configService.get('MAILPIT_PORT')),
      secure: configService.get('MAILPIT_SECURE') === 'true',
      auth: {
        user: configService.get('MAILPIT_USER'),
        pass: configService.get('MAILPIT_PASSWORD'),
      },
      from: configService.get('MAILPIT_FROM_EMAIL'),
      fromName: configService.get('MAILPIT_FROM_NAME'),
    }),
  },
];
