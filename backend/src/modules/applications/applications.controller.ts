import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Header,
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
import { AddNoteDto, ApplicationQuery, SubmitApplicationDto, UpdateApplicationDto } from './applications.dto.js';
import { ApplicationsService, STATUS_LABELS } from './applications.service.js';

@ApiTags('Public: applications')
@Controller('applications')
export class PublicApplicationsController {
  constructor(private readonly applications: ApplicationsService) {}

  /**
   * multipart/form-data with two parts:
   *  - `data`: the form answers as JSON (see SubmitApplicationDto)
   *  - `cv`:   optional file (PDF, DOC, DOCX, RTF, TXT, max 5 MB)
   * A plain JSON body (no CV) is accepted too.
   */
  @Public()
  @RateLimit(5, 60 * 60)
  @Post()
  @HttpCode(201)
  @ApiConsumes('multipart/form-data', 'application/json')
  @ApiBody({
    schema: {
      type: 'object',
      properties: { data: { type: 'string', description: 'JSON of SubmitApplicationDto' }, cv: { type: 'string', format: 'binary' } },
    },
  })
  @UseInterceptors(FileInterceptor('cv', { storage: memoryStorage(), limits: { fileSize: CV_MAX, files: 1, fields: 5 } }))
  async submit(@Body() body: Record<string, unknown>, @UploadedFile() cv?: Express.Multer.File) {
    let raw: unknown = body;
    if (typeof body?.data === 'string') {
      try {
        raw = JSON.parse(body.data);
      } catch {
        throw new BadRequestException('The application data could not be read.');
      }
    }
    const dto = plainToInstance(SubmitApplicationDto, raw);
    const errors = await validate(dto, { whitelist: true, forbidNonWhitelisted: true });
    if (errors.length) {
      const fields = Object.fromEntries(errors.map((e) => [e.property, Object.values(e.constraints ?? {})[0] ?? 'Invalid value']));
      throw new BadRequestException({ message: 'Please check the highlighted answers.', fields });
    }
    return this.applications.submit(dto, cv);
  }
}

@ApiTags('Admin: applications')
@ApiBearerAuth()
@Controller('admin/applications')
export class AdminApplicationsController {
  constructor(private readonly applications: ApplicationsService) {}

  @Get('statuses')
  statuses() {
    return Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label }));
  }

  @Get()
  list(@Query() q: ApplicationQuery) {
    return this.applications.list(q);
  }

  @Get('export.csv')
  @Header('Content-Type', 'text/csv; charset=utf-8')
  @Header('Content-Disposition', 'attachment; filename="applications.csv"')
  export(@CurrentUser() user: AuthUser, @Query() q: ApplicationQuery) {
    return this.applications.exportCsv(user, q);
  }

  @Get(':id')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.applications.get(id);
  }

  @Get(':id/cv')
  async cv(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    const { stream, name, mime } = await this.applications.cv(user, id);
    return new StreamableFile(stream, {
      type: mime,
      disposition: `attachment; filename="${name.replace(/[^\w.\- ]/g, '_')}"`,
    });
  }

  @Patch(':id')
  update(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateApplicationDto) {
    return this.applications.update(user, id, dto);
  }

  @Post(':id/notes')
  addNote(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: AddNoteDto) {
    return this.applications.addNote(user, id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.applications.remove(user, id);
  }
}
