import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { existsSync } from 'node:fs';
import { open, unlink } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';
import { Repository } from 'typeorm';
import type { AuthUser } from '../../common/auth.js';
import { SiteSetting } from '../../database/entities.js';
import { AuditService } from '../core/audit.service.js';
import {
  cleanVideoLink,
  HOME_VIDEO_KEY,
  looksLikeVideo,
  mediaDir,
  VIDEO_EXT,
  VIDEO_FILE_RE,
  VIDEO_MAX,
  type HomeVideoSetting,
} from './home-video.js';

/** The home page video: an uploaded file (kept under UPLOAD_DIR/media) or a YouTube / Vimeo / MP4 link. */
@Injectable()
export class MediaService {
  private readonly logger = new Logger(MediaService.name);

  constructor(
    @InjectRepository(SiteSetting) private readonly settings: Repository<SiteSetting>,
    private readonly audit: AuditService,
  ) {}

  async homeVideo() {
    const row = await this.settings.findOneBy({ key: HOME_VIDEO_KEY });
    return { video: (row?.value as HomeVideoSetting | undefined) ?? null, maxBytes: VIDEO_MAX };
  }

  /** `file` was already written to disk by the upload interceptor; it is removed again if it is not a video. */
  async setFile(actor: AuthUser, file: Express.Multer.File | undefined) {
    if (!file) throw new BadRequestException({ message: 'Please choose a video file to upload.', field: 'video' });
    const ext = extname(file.originalname).toLowerCase();
    try {
      if (!VIDEO_EXT.test(file.originalname) || !VIDEO_FILE_RE.test(basename(file.path)))
        throw new BadRequestException({ message: 'Please upload an MP4 or WebM video.', field: 'video' });
      if (!file.size || !looksLikeVideo(ext, await readHead(file.path)))
        throw new BadRequestException({ message: 'That file could not be read as a video. Please upload an MP4 or WebM file.', field: 'video' });
    } catch (err) {
      await this.removeFile(basename(file.path));
      throw err;
    }
    const value: HomeVideoSetting = {
      type: 'file',
      file: basename(file.path),
      name: file.originalname.slice(0, 200),
      size: file.size,
      mime: ext === '.webm' ? 'video/webm' : 'video/mp4',
    };
    return this.save(actor, value, { type: 'file', name: value.name, size: value.size });
  }

  async setLink(actor: AuthUser, raw: string) {
    const url = cleanVideoLink(raw);
    if (!url)
      throw new BadRequestException({
        message: 'Please paste a YouTube or Vimeo link, or an https link to an MP4 or WebM file.',
        field: 'url',
      });
    return this.save(actor, { type: 'link', url }, { type: 'link', url });
  }

  /** Back to the website's own video. */
  async reset(actor: AuthUser) {
    const { video: previous } = await this.homeVideo();
    await this.settings.delete({ key: HOME_VIDEO_KEY });
    await this.audit.record(actor, 'delete', 'setting', HOME_VIDEO_KEY);
    if (previous?.type === 'file') await this.removeFile(previous.file);
    return this.homeVideo();
  }

  /** Full path of an uploaded video, or null if the name is not one of ours or the file is gone. */
  filePath(name: string) {
    if (!VIDEO_FILE_RE.test(name)) return null;
    const path = join(mediaDir(), name);
    return existsSync(path) ? path : null;
  }

  private async save(actor: AuthUser, value: HomeVideoSetting, details: object) {
    const { video: previous } = await this.homeVideo();
    await this.settings.save({ key: HOME_VIDEO_KEY, value });
    await this.audit.record(actor, 'update', 'setting', HOME_VIDEO_KEY, details);
    if (previous?.type === 'file' && !(value.type === 'file' && value.file === previous.file)) await this.removeFile(previous.file);
    return this.homeVideo();
  }

  private async removeFile(name: string) {
    if (!VIDEO_FILE_RE.test(name)) return;
    await unlink(join(mediaDir(), name)).catch((err: NodeJS.ErrnoException) => {
      if (err.code !== 'ENOENT') this.logger.warn(`Could not delete video ${name}: ${err.message}`);
    });
  }
}

async function readHead(path: string, bytes = 16) {
  const fh = await open(path, 'r');
  try {
    const buf = Buffer.alloc(bytes);
    const { bytesRead } = await fh.read(buf, 0, bytes, 0);
    return buf.subarray(0, bytesRead);
  } finally {
    await fh.close();
  }
}
