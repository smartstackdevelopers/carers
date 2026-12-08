import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, Public, Roles, type AuthUser } from '../../common/auth.js';
import { StaffRole } from '../../database/entities.js';
import { CompanyDto, FaqDto, StatsDto, TestimonialDto, UpdateFaqDto, UpdateTestimonialDto } from './content.dto.js';
import { ContentService } from './content.service.js';

@ApiTags('Public: site content')
@Public()
@Controller('site')
export class PublicContentController {
  constructor(private readonly content: ContentService) {}

  /** Open vacancies, FAQs, testimonials, company details and stats in one call. */
  @Get()
  site() {
    return this.content.site();
  }
}

@ApiTags('Admin: content')
@ApiBearerAuth()
@Controller('admin')
export class AdminContentController {
  constructor(private readonly content: ContentService) {}

  @Get('faqs')
  faqs() {
    return this.content.listFaqs();
  }

  @Post('faqs')
  createFaq(@CurrentUser() u: AuthUser, @Body() dto: FaqDto) {
    return this.content.createFaq(u, dto);
  }

  @Patch('faqs/:id')
  updateFaq(@CurrentUser() u: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateFaqDto) {
    return this.content.updateFaq(u, id, dto);
  }

  @Delete('faqs/:id')
  removeFaq(@CurrentUser() u: AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.content.removeFaq(u, id);
  }

  @Get('testimonials')
  testimonials() {
    return this.content.listTestimonials();
  }

  @Post('testimonials')
  createTestimonial(@CurrentUser() u: AuthUser, @Body() dto: TestimonialDto) {
    return this.content.createTestimonial(u, dto);
  }

  @Patch('testimonials/:id')
  updateTestimonial(@CurrentUser() u: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateTestimonialDto) {
    return this.content.updateTestimonial(u, id, dto);
  }

  @Delete('testimonials/:id')
  removeTestimonial(@CurrentUser() u: AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.content.removeTestimonial(u, id);
  }

  @Get('settings')
  settings() {
    return this.content.getSettings();
  }

  @Roles(StaffRole.Admin)
  @Put('settings/company')
  setCompany(@CurrentUser() u: AuthUser, @Body() dto: CompanyDto) {
    return this.content.setCompany(u, dto);
  }

  @Roles(StaffRole.Admin)
  @Put('settings/stats')
  setStats(@CurrentUser() u: AuthUser, @Body() dto: StatsDto) {
    return this.content.setStats(u, dto);
  }
}
