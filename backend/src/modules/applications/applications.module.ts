import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Application, ApplicationEvent, StaffUser } from '../../database/entities.js';
import { MessagesModule } from '../messages/messages.module.js';
import { VacanciesModule } from '../vacancies/vacancies.module.js';
import { AdminApplicationsController, PublicApplicationsController } from './applications.controller.js';
import { ApplicationsService } from './applications.service.js';

// CvStorageService comes from the global CoreModule.
@Module({
  imports: [TypeOrmModule.forFeature([Application, ApplicationEvent, StaffUser]), VacanciesModule, MessagesModule],
  controllers: [PublicApplicationsController, AdminApplicationsController],
  providers: [ApplicationsService],
})
export class ApplicationsModule {}
