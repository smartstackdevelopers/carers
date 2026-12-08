import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import type { AuthUser, JwtPayload } from '../../common/auth.js';
import { StaffUser } from '../../database/entities.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    @InjectRepository(StaffUser) private readonly staff: Repository<StaffUser>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  /** The account is re-read on every request: deactivation, role and password changes apply at once. */
  async validate(payload: JwtPayload): Promise<AuthUser> {
    const user = await this.staff.findOne({
      where: { id: payload.sub },
      select: { id: true, email: true, role: true, full_name: true, is_active: true, token_version: true },
    });
    if (!user || !user.is_active || user.token_version !== payload.tv)
      throw new UnauthorizedException('Your session has ended. Please sign in again.');
    return { id: user.id, email: user.email, role: user.role, name: user.full_name };
  }
}
