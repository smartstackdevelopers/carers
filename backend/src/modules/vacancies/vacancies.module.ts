import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Application, Vacancy } from '../../database/entities.js';
import { AdminVacanciesController, PublicVacanciesController } from './vacancies.controller.js';
import { VacanciesService } from './vacancies.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Vacancy, Application])],
  controllers: [PublicVacanciesController, AdminVacanciesController],
  providers: [VacanciesService],
  exports: [VacanciesService],
})
export class VacanciesModule {}
