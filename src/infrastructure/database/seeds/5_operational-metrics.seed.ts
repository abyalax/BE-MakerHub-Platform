import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';
import { Entitlement } from '~/modules/entitlements/entities/entitlement.entity';
import { Enrollment } from '~/modules/enrollments/entities/enrollment.entity';
import { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import { RevenueShareRule } from '~/modules/revenue/entities/revenue-share-rule.entity';
import { MentorPayout } from '~/modules/mentors/entities/mentor-payout.entity';
import { Visitor } from '~/modules/users/entities/visitor.entity';
import { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';
import * as mock from '../mock/operational-metrics.mock';

export class OperationalMetricsSeeder implements Seeder {
  track = true;

  public async run(dataSource: DataSource): Promise<void> {
    // 1. Inject educational privilege entitlement access tokens
    await dataSource.getRepository(Entitlement).insert(mock.mockEntitlements);
    console.log('✅ Seeded: Course access privileges successfully granted');

    // 2. Instantiate student active studying track records
    await dataSource.getRepository(Enrollment).insert(mock.mockEnrollments);
    console.log('✅ Seeded: Student classroom study timelines initialized');

    // 3. Setup laboratory workbench task execution progress monitoring metrics
    await dataSource.getRepository(ProjectProgress).insert(mock.mockProjectProgress);
    console.log('✅ Seeded: Practical laboratory workbenches tracker online');

    // 4. Configure corporate revenue distribution parameters
    await dataSource.getRepository(RevenueShareRule).insert(mock.mockRevenueShareRules);
    console.log('✅ Seeded: Financial split distribution conditions applied');

    // 5. Track accounting disbursal ledger streams due to instructors
    await dataSource.getRepository(MentorPayout).insert(mock.mockMentorPayouts);
    console.log('✅ Seeded: Instructor earned balance payout request logs appended');

    // 6. Log client analytical telemetry anonymous device indicators
    await dataSource.getRepository(Visitor).insert(mock.mockVisitors);
    console.log('✅ Seeded: Operational clickstream visitor records tracking');

    // 7. Log clickstream navigational track paths
    await dataSource.getRepository(TrafficEvent).insert(mock.mockTrafficEvents);
    console.log('✅ Seeded: Analytical conversion path footprints completed successfully');
  }
}
