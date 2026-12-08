import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Application, ApplicationEvent, StaffUser } from '../../database/entities.js';
import { MessagesModule } from '../messages/messages.module.js';
import { VacanciesModule } from '../vacancies/vacancies.module.js';
import { AdminApplicationsController, PublicApplicationsController } from './applications.controller.js';
import { ApplicationsService } from './applications.service.js';
import { CvStorageService } from './cv-storage.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Application, ApplicationEvent, StaffUser]), VacanciesModule, MessagesModule],
  controllers: [PublicApplicationsController, AdminApplicationsController],
  providers: [ApplicationsService, CvStorageService],
})
export class ApplicationsModule {}
