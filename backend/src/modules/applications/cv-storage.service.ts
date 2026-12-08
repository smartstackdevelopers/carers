import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import { createReadStream, existsSync } from 'node:fs';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { CV_EXT, CV_MAX } from '../../common/validation.js';

/** Checks the first bytes so a renamed executable can't pass as a CV. */
function looksLike(ext: string, buf: Buffer): boolean {
  const head = buf.subarray(0, 8);
  switch (ext) {
    case '.pdf':
      return head.subarray(0, 4).toString('latin1') === '%PDF';
    case '.docx':
      return head[0] === 0x50 && head[1] === 0x4b; // ZIP container
    case '.doc':
      return head.toString('hex').startsWith('d0cf11e0a1b11ae1'); // OLE2
    case '.rtf':
      return head.subarray(0, 5).toString('latin1') === '{\\rtf';
    case '.txt':
      return !buf.subarray(0, 4096).includes(0);
    default:
      return false;
  }
}

/** Stores CVs on disk under UPLOAD_DIR/cvs. Files are never served statically. */
@Injectable()
export class CvStorageService {
  private readonly logger = new Logger(CvStorageService.name);
  private readonly root: string;

  constructor(config: ConfigService) {
    this.root = resolve(config.get('UPLOAD_DIR', './uploads'), 'cvs');
  }

  validate(file: Express.Multer.File) {
    const ext = extname(file.originalname).toLowerCase();
    if (!CV_EXT.test(file.originalname)) throw new BadRequestException({ message: 'Please upload a PDF, Word (.doc or .docx), RTF or text file.', field: 'cv' });
    if (file.size > CV_MAX) throw new BadRequestException({ message: 'That file is larger than 5 MB. Please upload a smaller file.', field: 'cv' });
    if (!file.size || !looksLike(ext, file.buffer))
      throw new BadRequestException({ message: 'That file could not be read. Please upload a PDF, Word, RTF or text file.', field: 'cv' });
  }

  async save(file: Express.Multer.File): Promise<string> {
    await mkdir(this.root, { recursive: true });
    const name = `${randomUUID()}${extname(file.originalname).toLowerCase()}`;
    await writeFile(join(this.root, name), file.buffer, { mode: 0o600 });
    return name;
  }

  open(name: string) {
    const path = this.safePath(name);
    return path && existsSync(path) ? createReadStream(path) : null;
  }

  async remove(name: string | null | undefined) {
    const path = name ? this.safePath(name) : null;
    if (!path) return;
    await unlink(path).catch((err: NodeJS.ErrnoException) => {
      if (err.code !== 'ENOENT') this.logger.warn(`Could not delete CV ${name}: ${err.message}`);
    });
  }

  private safePath(name: string) {
    const path = resolve(this.root, name);
    return path.startsWith(this.root) ? path : null;
  }
}
