import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Faq, SiteSetting, Testimonial } from '../../database/entities.js';
import { VacanciesModule } from '../vacancies/vacancies.module.js';
import { AdminContentController, PublicContentController } from './content.controller.js';
import { ContentService } from './content.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Faq, Testimonial, SiteSetting]), VacanciesModule],
  controllers: [PublicContentController, AdminContentController],
  providers: [ContentService],
})
export class ContentModule {}
