import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, Public, type AuthUser } from '../../common/auth.js';
import { RateLimit } from '../../common/rate-limit.js';
import { ContactService } from './contact.service.js';
import { JobAlertsService } from './job-alerts.service.js';
import { ContactDto, MessageQuery, SubscribeDto, SubscriberQuery, UnsubscribeDto, UpdateMessageDto } from './messages.dto.js';

@ApiTags('Public: contact & job alerts')
@Public()
@Controller()
export class PublicMessagesController {
  constructor(
    private readonly contact: ContactService,
    private readonly alerts: JobAlertsService,
  ) {}

  @RateLimit(5, 60 * 60)
  @Post('contact')
  @HttpCode(201)
  send(@Body() dto: ContactDto) {
    return this.contact.create(dto);
  }

  @RateLimit(5, 60 * 60)
  @Post('job-alerts')
  @HttpCode(201)
  subscribe(@Body() dto: SubscribeDto) {
    if (dto.website) return { ok: true };
    return this.alerts.subscribe(dto);
  }

  @RateLimit(20, 60 * 60)
  @Post('job-alerts/unsubscribe')
  @HttpCode(200)
  unsubscribe(@Body() dto: UnsubscribeDto) {
    return this.alerts.unsubscribe(dto.token);
  }
}

@ApiTags('Admin: contact messages')
@ApiBearerAuth()
@Controller('admin/messages')
export class AdminMessagesController {
  constructor(private readonly contact: ContactService) {}

  @Get()
  list(@Query() q: MessageQuery) {
    return this.contact.list(q);
  }

  @Get(':id')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.contact.get(id);
  }

  @Patch(':id')
  update(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateMessageDto) {
    return this.contact.update(user, id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.contact.remove(user, id);
  }
}

@ApiTags('Admin: job alert subscribers')
@ApiBearerAuth()
@Controller('admin/subscribers')
export class AdminSubscribersController {
  constructor(private readonly alerts: JobAlertsService) {}

  @Get()
  list(@Query() q: SubscriberQuery) {
    return this.alerts.list(q);
  }

  @Delete(':id')
  remove(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.alerts.remove(user, id);
  }
}
