import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { EXPIRY_JOB, PAYMENT_QUEUE, WEBHOOK_JOB } from '../payment.constant';
import { WebhookEventType } from '../payment.enum';
import { PaymentService } from '../payment.service';
import { WebhookJobData } from '../interfaces/xendit-webhook.interface';

@Processor(PAYMENT_QUEUE)
export class PaymentWebhookProcessor extends WorkerHost {
  constructor(private readonly paymentService: PaymentService) {
    super();
  }

  async process(job: Job<WebhookJobData>): Promise<void> {
    if (job.name === EXPIRY_JOB) {
      const data = job.data as unknown as { transactionId: string };
      await this.paymentService.markExpired(data.transactionId);
      return;
    }
    if (job.name !== WEBHOOK_JOB) return;

    switch (job.data.type) {
      case WebhookEventType.INVOICE:
        await this.paymentService.processInvoiceWebhook(job.data.payload as never);
        return;
      case WebhookEventType.VIRTUAL_ACCOUNT:
        await this.paymentService.processVirtualAccountWebhook(job.data.payload as never);
        return;
      case WebhookEventType.QRIS:
        await this.paymentService.processQrisWebhook(job.data.payload as never);
        return;
      case WebhookEventType.EWALLET:
        await this.paymentService.processEwalletWebhook(job.data.payload as never);
        return;
      default:
        return;
    }
  }
}
