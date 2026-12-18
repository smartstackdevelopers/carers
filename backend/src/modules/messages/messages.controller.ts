import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  StreamableFile,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { memoryStorage } from 'multer';
import { CurrentUser, Public, type AuthUser } from '../../common/auth.js';
import { RateLimit } from '../../common/rate-limit.js';
import { CV_MAX } from '../../common/validation.js';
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

  /**
   * JSON (see ContactDto), or multipart/form-data with two parts:
   *  - `data`: the form answers as JSON
   *  - `cv`:   optional file (PDF, DOC, DOCX, RTF, TXT, max 5 MB)
   */
  @RateLimit(5, 60 * 60)
  @Post('contact')
  @HttpCode(201)
  @ApiConsumes('application/json', 'multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: { data: { type: 'string', description: 'JSON of ContactDto' }, cv: { type: 'string', format: 'binary' } },
    },
  })
  @UseInterceptors(FileInterceptor('cv', { storage: memoryStorage(), limits: { fileSize: CV_MAX, files: 1, fields: 5 } }))
  async send(@Body() body: Record<string, unknown>, @UploadedFile() cv?: Express.Multer.File) {
    let raw: unknown = body;
    if (typeof body?.data === 'string') {
      try {
        raw = JSON.parse(body.data);
      } catch {
        throw new BadRequestException('The message could not be read.');
      }
    }
    const dto = plainToInstance(ContactDto, raw);
    const errors = await validate(dto, { whitelist: true, forbidNonWhitelisted: true });
    if (errors.length) {
      const fields = Object.fromEntries(errors.map((e) => [e.property, Object.values(e.constraints ?? {})[0] ?? 'Invalid value']));
      throw new BadRequestException({ message: 'Please check the highlighted fields.', fields });
    }
    return this.contact.create(dto, cv);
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

  @Get(':id/cv')
  async cv(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    const { stream, name, mime } = await this.contact.cv(user, id);
    return new StreamableFile(stream, {
      type: mime,
      disposition: `attachment; filename="${name.replace(/[^\w.\- ]/g, '_')}"`,
    });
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
