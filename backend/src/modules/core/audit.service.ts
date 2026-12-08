import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { AuthUser } from '../../common/auth.js';
import { AuditLog } from '../../database/entities.js';

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(@InjectRepository(AuditLog) private readonly logs: Repository<AuditLog>) {}

  async record(actor: AuthUser | null, action: string, entity: string, entityId?: string | null, details?: unknown) {
    try {
      await this.logs.insert({
        actor_id: actor?.id ?? null,
        actor_email: actor?.email ?? null,
        action,
        entity,
        entity_id: entityId ?? null,
        details: (details ?? null) as never,
      });
    } catch (err) {
      this.logger.error(`Audit write failed: ${(err as Error).message}`);
    }
  }
}
