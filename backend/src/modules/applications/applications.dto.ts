import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  Equals,
  IsArray,
  IsBoolean,
  IsDateString,
  IsEmail,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { PaginationQuery } from '../../common/pagination.js';
import { OPTIONS, POSTCODE_RE } from '../../common/validation.js';
import { ApplicationStatus } from '../../database/entities.js';

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);

/** Exactly the fields of the website's application form (src/pages/Apply.tsx). */
export class SubmitApplicationDto {
  @ApiProperty() @Transform(trim) @IsString() @MinLength(2) @MaxLength(60) firstName: string;
  @ApiProperty() @Transform(trim) @IsString() @MinLength(2) @MaxLength(60) lastName: string;
  @ApiProperty() @Transform(trim) @IsEmail({}, { message: 'Please enter a valid email address.' }) @MaxLength(160) email: string;
  @ApiProperty() @Transform(trim) @IsString() @MaxLength(30) phone: string;

  @ApiProperty()
  @Transform(trim)
  @Matches(POSTCODE_RE, { message: 'Please enter a valid UK postcode.' })
  postcode: string;

  @ApiProperty({ enum: ['yes'] }) @Equals('yes', { message: 'Our care roles are open to people aged 18 and over.' }) over18: 'yes';

  @ApiProperty({ description: 'Vacancy slug, or "general"' }) @IsString() @MaxLength(80) role: string;

  @ApiProperty({ enum: OPTIONS.workTypes, isArray: true })
  @IsArray()
  @ArrayMinSize(1, { message: 'Please choose at least one type of work.' })
  @ArrayMaxSize(OPTIONS.workTypes.length)
  @IsIn(OPTIONS.workTypes, { each: true })
  workTypes: string[];

  @ApiProperty({ enum: OPTIONS.days, isArray: true })
  @IsArray()
  @ArrayMinSize(1, { message: 'Please choose the days you could usually work.' })
  @ArrayMaxSize(7)
  @IsIn(OPTIONS.days, { each: true })
  days: string[];

  @ApiProperty({ enum: OPTIONS.start }) @IsIn(OPTIONS.start) start: string;
  @ApiProperty({ enum: ['yes', 'no'] }) @IsIn(['yes', 'no']) licence: 'yes' | 'no';

  @ApiPropertyOptional({ enum: ['yes', 'no'] })
  @ValidateIf((o: SubmitApplicationDto) => o.licence === 'yes')
  @IsIn(['yes', 'no'], { message: 'Please tell us if you have access to a car.' })
  car?: '' | 'yes' | 'no';

  @ApiProperty({ enum: OPTIONS.experience }) @IsIn(OPTIONS.experience) experience: string;

  @ApiPropertyOptional({ enum: OPTIONS.quals, isArray: true })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(OPTIONS.quals.length)
  @IsIn(OPTIONS.quals, { each: true })
  quals?: string[];

  @ApiProperty({ enum: OPTIONS.dbs }) @IsIn(OPTIONS.dbs) dbs: string;
  @ApiProperty({ enum: OPTIONS.rightToWork }) @IsIn(OPTIONS.rightToWork) rightToWork: string;
  @ApiPropertyOptional() @IsOptional() @Transform(trim) @IsString() @MaxLength(1000) about?: string;
  @ApiPropertyOptional({ enum: ['', ...OPTIONS.heard] }) @IsOptional() @IsIn(['', ...OPTIONS.heard]) heard?: string;

  @ApiProperty() @Equals(true, { message: 'Please confirm so we can process your application.' }) consent: true;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() alerts?: boolean;

  /** Spam trap: hidden from people, bots fill it in. Must be empty. */
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(200) website?: string;
}

export class ApplicationQuery extends PaginationQuery {
  @ApiPropertyOptional({ enum: ApplicationStatus }) @IsOptional() @IsEnum(ApplicationStatus) status?: ApplicationStatus;
  @ApiPropertyOptional() @IsOptional() @IsUUID() vacancy_id?: string;
  @ApiPropertyOptional({ description: 'Role slug or "general"' }) @IsOptional() @IsString() @MaxLength(80) role?: string;
  @ApiPropertyOptional() @IsOptional() @IsUUID() assigned_to?: string;
  @ApiPropertyOptional({ description: 'Name, email, phone, postcode or reference' }) @IsOptional() @IsString() @MaxLength(100) q?: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() from?: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() to?: string;
  @ApiPropertyOptional({ enum: ['newest', 'oldest'] }) @IsOptional() @IsIn(['newest', 'oldest']) sort?: 'newest' | 'oldest';
}

export class UpdateApplicationDto {
  @ApiPropertyOptional({ enum: ApplicationStatus }) @IsOptional() @IsEnum(ApplicationStatus) status?: ApplicationStatus;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @ValidateIf((_o, v) => v !== null)
  @IsUUID()
  assigned_to?: string | null;

  @ApiPropertyOptional({ minimum: 1, maximum: 5, nullable: true })
  @IsOptional()
  @ValidateIf((_o, v) => v !== null)
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  rating?: number | null;

  @ApiPropertyOptional({ description: 'Optional note saved with a status change' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  note?: string;
}

export class AddNoteDto {
  @ApiProperty() @Transform(trim) @IsString() @MinLength(1) @MaxLength(4000) note: string;
}
