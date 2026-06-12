import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';
import { SubscriptionPlan } from '~/modules/subscriptions/entities/subscription-plan.entity';
import { Order } from '~/modules/orders/entities/order.entity';
import { Payment } from '~/modules/payments/entities/payment.entity';
import { Subscription } from '~/modules/subscriptions/entities/subscription.entity';
import * as mock from '../mock/commerce.mock';

export class CommerceSeeder implements Seeder {
  track = true;

  public async run(dataSource: DataSource): Promise<void> {
    // 1. Setup subscription product tiers
    await dataSource.getRepository(SubscriptionPlan).insert(mock.mockSubscriptionPlans);
    console.log('✅ Seeded: Commercial subscription pricing options active');

    // 2. Generate historical purchasing order sheets
    await dataSource.getRepository(Order).insert(mock.mockOrders);
    console.log('✅ Seeded: Customer purchasing order records logged successfully');

    // 3. Document incoming external transaction settlements from payment gateway
    await dataSource.getRepository(Payment).insert(mock.mockPayments);
    console.log('✅ Seeded: Financial transaction clearing logs completed');

    // 4. Provision billing status memberships for targeted student accounts
    await dataSource.getRepository(Subscription).insert(mock.mockSubscriptions);
    console.log('✅ Seeded: Active recurring subscription passes active');
  }
}
