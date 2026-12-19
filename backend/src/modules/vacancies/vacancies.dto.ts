import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsDateString,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { PaginationQuery } from '../../common/pagination.js';
import { VacancyStatus } from '../../database/entities.js';

export const CATEGORIES = ['Care & Support', 'Senior & Specialist', 'Office & Management', 'Cleaning'];
export const JOB_TYPES = ['Full-time', 'Part-time', 'Live-in', 'Nights', 'Weekends', 'Flexible'];
export const EXPERIENCE_LEVELS = ['No experience needed', 'Some experience', 'Experienced'];
export const DRIVER_OPTIONS = ['Required', 'Preferred', 'Not required'];

export class CreateVacancyDto {
  @ApiPropertyOptional({ description: 'URL name; made from the title when left out', example: 'home-care-assistant' })
  @IsOptional()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'slug may only contain lower-case letters, numbers and dashes' })
  @MaxLength(80)
  slug?: string;

  @ApiProperty() @IsString() @MinLength(3) @MaxLength(120) title: string;
  @ApiProperty({ enum: CATEGORIES }) @IsIn(CATEGORIES) category: string;
  @ApiProperty() @IsString() @MinLength(2) @MaxLength(120) location: string;

  @ApiProperty({ enum: JOB_TYPES, isArray: true })
  @IsArray()
  @ArrayMaxSize(6)
  @IsIn(JOB_TYPES, { each: true })
  types: string[];

  @ApiProperty() @IsString() @MaxLength(120) pay: string;
  @ApiProperty() @IsString() @MaxLength(160) hours: string;
  @ApiProperty({ enum: EXPERIENCE_LEVELS }) @IsIn(EXPERIENCE_LEVELS) experience: string;
  @ApiProperty({ enum: DRIVER_OPTIONS }) @IsIn(DRIVER_OPTIONS) driver: string;
  @ApiPropertyOptional({ description: 'Defaults to today' }) @IsOptional() @IsDateString() posted?: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() closing?: string | null;
  @ApiPropertyOptional({ example: 'var(--indigo)' }) @IsOptional() @IsString() @MaxLength(40) accent?: string;
  @ApiProperty() @IsString() @MinLength(10) @MaxLength(400) summary: string;
  @ApiProperty() @IsString() @MinLength(10) @MaxLength(4000) about: string;

  @ApiProperty({ type: [String] }) @IsArray() @ArrayMaxSize(30) @IsString({ each: true }) @MaxLength(400, { each: true }) responsibilities: string[];
  @ApiProperty({ type: [String] }) @IsArray() @ArrayMaxSize(30) @IsString({ each: true }) @MaxLength(400, { each: true }) requirements: string[];
  @ApiPropertyOptional({ type: [String] }) @IsOptional() @IsArray() @ArrayMaxSize(30) @IsString({ each: true }) @MaxLength(400, { each: true }) niceToHave?: string[];
  @ApiPropertyOptional({ type: [String] }) @IsOptional() @IsArray() @ArrayMaxSize(30) @IsString({ each: true }) @MaxLength(400, { each: true }) perks?: string[];

  @ApiPropertyOptional({ enum: VacancyStatus, default: VacancyStatus.Draft }) @IsOptional() @IsEnum(VacancyStatus) status?: VacancyStatus;
  @ApiPropertyOptional() @IsOptional() @Type(() => Number) @IsInt() sort_order?: number;
}

export class UpdateVacancyDto extends PartialType(CreateVacancyDto) {}

export class AdminVacancyQuery extends PaginationQuery {
  @ApiPropertyOptional({ enum: VacancyStatus }) @IsOptional() @IsEnum(VacancyStatus) status?: VacancyStatus;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) q?: string;
}
