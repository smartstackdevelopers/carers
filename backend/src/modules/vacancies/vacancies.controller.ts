import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, Public, type AuthUser } from '../../common/auth.js';
import { AdminVacancyQuery, CreateVacancyDto, UpdateVacancyDto } from './vacancies.dto.js';
import { VacanciesService } from './vacancies.service.js';

@ApiTags('Public: vacancies')
@Public()
@Controller('vacancies')
export class PublicVacanciesController {
  constructor(private readonly vacancies: VacanciesService) {}

  @Get()
  list() {
    return this.vacancies.listOpen();
  }

  @Get(':slug')
  get(@Param('slug') slug: string) {
    return this.vacancies.getOpen(slug);
  }
}

@ApiTags('Admin: vacancies')
@ApiBearerAuth()
@Controller('admin/vacancies')
export class AdminVacanciesController {
  constructor(private readonly vacancies: VacanciesService) {}

  @Get()
  list(@Query() q: AdminVacancyQuery) {
    return this.vacancies.adminList(q);
  }

  @Get(':id')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.vacancies.adminGet(id);
  }

  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateVacancyDto) {
    return this.vacancies.create(user, dto);
  }

  @Post(':id/duplicate')
  duplicate(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.vacancies.duplicate(user, id);
  }

  @Patch(':id')
  update(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateVacancyDto) {
    return this.vacancies.update(user, id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.vacancies.remove(user, id);
  }
}
