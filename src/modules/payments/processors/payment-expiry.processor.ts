import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { EXPIRY_JOB, PAYMENT_QUEUE, WEBHOOK_JOB } from '../payment.constant';
import { WebhookEventType } from '../payment.enum';
import { WebhookJobData } from '../interfaces/xendit-webhook.interface';
import { PaymentService } from '../payment.service';

type ExpiryJobData = {
  transactionId: string;
  externalId: string;
};

@Processor(PAYMENT_QUEUE)
export class PaymentExpiryProcessor extends WorkerHost {
  constructor(private readonly paymentService: PaymentService) {
    super();
  }

  async process(job: Job<ExpiryJobData | WebhookJobData>): Promise<void> {
    if (job.name === EXPIRY_JOB) {
      await this.paymentService.markExpired((job.data as ExpiryJobData).transactionId);
      return;
    }
    if (job.name !== WEBHOOK_JOB) return;

    const data = job.data as WebhookJobData;
    switch (data.type) {
      case WebhookEventType.INVOICE:
        await this.paymentService.processInvoiceWebhook(data.payload as never);
        return;
      case WebhookEventType.VIRTUAL_ACCOUNT:
        await this.paymentService.processVirtualAccountWebhook(data.payload as never);
        return;
      case WebhookEventType.QRIS:
        await this.paymentService.processQrisWebhook(data.payload as never);
        return;
      case WebhookEventType.EWALLET:
        await this.paymentService.processEwalletWebhook(data.payload as never);
        return;
      default:
        return;
    }
  }
}
