import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { EmailService } from './email.service';
import { PinoLogger } from 'nestjs-pino';

@Processor('email')
export class EmailProcessor extends WorkerHost {
  constructor(
    private readonly logger: PinoLogger,
    private readonly emailService: EmailService,
  ) {
    super();
  }

  async process(job: Job): Promise<void> {
    if (job.name === 'send-ticket-email') {
      const { ticketId } = job.data as { ticketId: string };
      this.logger.info(`Processing send-ticket-email job for ticketId: ${ticketId}, jobId: ${job.id}`);
      // Do Work Processing here
      // Mock async work (2 seconds)
      await new Promise((resolve) => setTimeout(resolve, 2000));
      this.logger.info(`Finished send-ticket-email job for ticketId: ${ticketId}, jobId: ${job.id}`);
    }
  }
}
