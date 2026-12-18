import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiProperty, ApiTags } from '@nestjs/swagger';
import { IsString, MaxLength } from 'class-validator';
import type { Response } from 'express';
import { randomUUID } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { extname } from 'node:path';
import { diskStorage } from 'multer';
import { CurrentUser, Public, Roles, type AuthUser } from '../../common/auth.js';
import { StaffRole } from '../../database/entities.js';
import { mediaDir, VIDEO_EXT, VIDEO_MAX } from './home-video.js';
import { MediaService } from './media.service.js';

export class HomeVideoLinkDto {
  @ApiProperty({ example: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' })
  @IsString()
  @MaxLength(500)
  url: string;
}

/** Videos go straight to disk (they can be up to 100 MB), under a name the server picks. */
const videoUpload = FileInterceptor('video', {
  storage: diskStorage({
    destination: (_req, _file, cb) => {
      const dir = mediaDir();
      mkdir(dir, { recursive: true }).then(
        () => cb(null, dir),
        (err: Error) => cb(err, dir),
      );
    },
    filename: (_req, file, cb) => cb(null, `${randomUUID()}${extname(file.originalname).toLowerCase()}`),
  }),
  fileFilter: (_req, file, cb) =>
    VIDEO_EXT.test(file.originalname)
      ? cb(null, true)
      : cb(new BadRequestException({ message: 'Please upload an MP4 or WebM video.', field: 'video' }), false),
  limits: { fileSize: VIDEO_MAX, files: 1, fields: 2 },
});

@ApiTags('Public: site content')
@Public()
@Controller('media')
export class PublicMediaController {
  constructor(private readonly media: MediaService) {}

  /** An uploaded video (supports Range requests, so browsers can stream and loop it). */
  @Get(':file')
  file(@Param('file') name: string, @Res() res: Response) {
    const path = this.media.filePath(name);
    if (!path) throw new NotFoundException('Video not found.');
    // The website may be on another domain than the API.
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.sendFile(path, { maxAge: '30d', immutable: true }, (err) => {
      if (err && !res.headersSent) res.status(404).json({ message: 'Video not found.' });
    });
  }
}

@ApiTags('Admin: content')
@ApiBearerAuth()
@Roles(StaffRole.Admin)
@Controller('admin/settings/home-video')
export class AdminMediaController {
  constructor(private readonly media: MediaService) {}

  /** The current choice (null means the website's own video) and the upload size limit. */
  @Get()
  get() {
    return this.media.homeVideo();
  }

  @Post()
  @UseInterceptors(videoUpload)
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { video: { type: 'string', format: 'binary' } } } })
  upload(@CurrentUser() u: AuthUser, @UploadedFile() file?: Express.Multer.File) {
    return this.media.setFile(u, file);
  }

  @Put()
  link(@CurrentUser() u: AuthUser, @Body() dto: HomeVideoLinkDto) {
    return this.media.setLink(u, dto.url);
  }

  @Delete()
  reset(@CurrentUser() u: AuthUser) {
    return this.media.reset(u);
  }
}
