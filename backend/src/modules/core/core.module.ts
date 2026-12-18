import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditLog } from '../../database/entities.js';
import { CvStorageService } from '../applications/cv-storage.service.js';
import { AuditService } from './audit.service.js';
import { MailService } from './mail.service.js';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([AuditLog])],
  providers: [MailService, AuditService, CvStorageService],
  exports: [MailService, AuditService, CvStorageService],
})
export class CoreModule {}
