import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContactMessage, JobAlertSubscription } from '../../database/entities.js';
import { ContactService } from './contact.service.js';
import { JobAlertsService } from './job-alerts.service.js';
import { AdminMessagesController, AdminSubscribersController, PublicMessagesController } from './messages.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([ContactMessage, JobAlertSubscription])],
  controllers: [PublicMessagesController, AdminMessagesController, AdminSubscribersController],
  providers: [ContactService, JobAlertsService],
  exports: [JobAlertsService],
})
export class MessagesModule {}
