import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SiteSetting } from '../../database/entities.js';
import { AdminMediaController, PublicMediaController } from './media.controller.js';
import { MediaService } from './media.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([SiteSetting])],
  controllers: [PublicMediaController, AdminMediaController],
  providers: [MediaService],
})
export class MediaModule {}
