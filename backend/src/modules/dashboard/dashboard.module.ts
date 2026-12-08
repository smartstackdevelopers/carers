import { Controller, Get, Injectable, Module, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiPropertyOptional, ApiTags } from '@nestjs/swagger';
import { InjectDataSource, TypeOrmModule } from '@nestjs/typeorm';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { DataSource } from 'typeorm';
import { Roles } from '../../common/auth.js';
import { PaginationQuery, toPage } from '../../common/pagination.js';
import {
  Application,
  ApplicationStatus,
  AuditLog,
  ContactMessage,
  JobAlertSubscription,
  MessageStatus,
  StaffRole,
  Vacancy,
  VacancyStatus,
} from '../../database/entities.js';

class AuditQuery extends PaginationQuery {
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(40) entity?: string;
}

@Injectable()
export class DashboardService {
  constructor(@InjectDataSource() private readonly db: DataSource) {}

  async summary() {
    const apps = this.db.getRepository(Application);
    const [byStatus, last30, perDay, byRole, sources, openVacancies, newMessages, subscribers] = await Promise.all([
      apps.createQueryBuilder('a').select('a.status', 'status').addSelect('COUNT(*)::int', 'count').groupBy('a.status').getRawMany(),
      apps.createQueryBuilder('a').where("a.created_at >= now() - interval '30 days'").getCount(),
      apps
        .createQueryBuilder('a')
        .select("to_char(date_trunc('day', a.created_at), 'YYYY-MM-DD')", 'day')
        .addSelect('COUNT(*)::int', 'count')
        .where("a.created_at >= now() - interval '30 days'")
        .groupBy('1')
        .orderBy('1')
        .getRawMany(),
      apps
        .createQueryBuilder('a')
        .select('a.role_title', 'role')
        .addSelect('COUNT(*)::int', 'count')
        .groupBy('a.role_title')
        .orderBy('count', 'DESC')
        .limit(10)
        .getRawMany(),
      apps
        .createQueryBuilder('a')
        .select("COALESCE(a.heard, 'Not given')", 'source')
        .addSelect('COUNT(*)::int', 'count')
        .groupBy('1')
        .orderBy('count', 'DESC')
        .getRawMany(),
      this.db
        .getRepository(Vacancy)
        .createQueryBuilder('v')
        .where('v.status = :s', { s: VacancyStatus.Published })
        .andWhere('(v.closing IS NULL OR v.closing >= CURRENT_DATE)')
        .getCount(),
      this.db.getRepository(ContactMessage).countBy({ status: MessageStatus.New }),
      this.db.getRepository(JobAlertSubscription).countBy({ active: true }),
    ]);
    const statusCounts = Object.fromEntries(Object.values(ApplicationStatus).map((s) => [s, 0])) as Record<string, number>;
    for (const r of byStatus) statusCounts[r.status] = r.count;
    return {
      applications: {
        total: Object.values(statusCounts).reduce((a, b) => a + b, 0),
        new: statusCounts.new,
        last30Days: last30,
        byStatus: statusCounts,
        perDay,
        byRole,
        sources,
      },
      openVacancies,
      newMessages,
      activeSubscribers: subscribers,
    };
  }

  async audit(q: AuditQuery) {
    const qb = this.db.getRepository(AuditLog).createQueryBuilder('l').orderBy('l.created_at', 'DESC').take(q.limit).skip(q.offset);
    if (q.entity) qb.where('l.entity = :e', { e: q.entity });
    return toPage(await qb.getManyAndCount(), q);
  }
}

@ApiTags('Admin: dashboard')
@ApiBearerAuth()
@Controller('admin')
export class DashboardController {
  constructor(private readonly dashboard: DashboardService) {}

  @Get('dashboard')
  summary() {
    return this.dashboard.summary();
  }

  @Roles(StaffRole.Admin)
  @Get('audit-log')
  audit(@Query() q: AuditQuery) {
    return this.dashboard.audit(q);
  }
}

@Module({
  imports: [TypeOrmModule.forFeature([])],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
