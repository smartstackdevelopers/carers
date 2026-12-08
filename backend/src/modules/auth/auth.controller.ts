import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, Public, Roles, type AuthUser } from '../../common/auth.js';
import { RateLimit } from '../../common/rate-limit.js';
import { StaffRole } from '../../database/entities.js';
import { ChangePasswordDto, CreateStaffDto, LoginDto, UpdateStaffDto } from './auth.dto.js';
import { AuthService } from './auth.service.js';

@ApiTags('Staff auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @RateLimit(10, 15 * 60)
  @Post('login')
  @HttpCode(200)
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  @ApiBearerAuth()
  @Get('me')
  me(@CurrentUser() user: AuthUser) {
    return this.auth.me(user.id);
  }

  @ApiBearerAuth()
  @RateLimit(10, 15 * 60)
  @Post('change-password')
  @HttpCode(200)
  changePassword(@CurrentUser() user: AuthUser, @Body() dto: ChangePasswordDto) {
    return this.auth.changePassword(user, dto);
  }
}

@ApiTags('Admin: staff accounts')
@ApiBearerAuth()
@Roles(StaffRole.Admin)
@Controller('admin/staff')
export class StaffController {
  constructor(private readonly auth: AuthService) {}

  @Get()
  list() {
    return this.auth.listStaff();
  }

  /** Names of active staff, for "assign to" lists. Open to every staff role. */
  @Roles(StaffRole.Recruiter)
  @Get('options')
  options() {
    return this.auth.staffOptions();
  }

  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateStaffDto) {
    return this.auth.createStaff(user, dto);
  }

  @Patch(':id')
  update(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateStaffDto) {
    return this.auth.updateStaff(user, id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.auth.deleteStaff(user, id);
  }
}
