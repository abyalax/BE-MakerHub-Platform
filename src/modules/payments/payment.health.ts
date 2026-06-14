import { Injectable } from '@nestjs/common';
import { HealthIndicatorResult } from '@nestjs/terminus';
import { PaymentService } from './payment.service';

@Injectable()
export class PaymentHealthIndicator {
  constructor(private readonly paymentService: PaymentService) {}

  async isHealthy(key = 'payments'): Promise<HealthIndicatorResult> {
    const healthy = await this.paymentService.ping();
    return {
      [key]: {
        status: healthy ? 'up' : 'down',
      },
    };
  }
}
