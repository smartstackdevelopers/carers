import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditLog } from '../../database/entities.js';
import { AuditService } from './audit.service.js';
import { MailService } from './mail.service.js';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([AuditLog])],
  providers: [MailService, AuditService],
  exports: [MailService, AuditService],
})
export class CoreModule {}
