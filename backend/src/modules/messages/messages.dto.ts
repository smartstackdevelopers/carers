import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  Equals,
  IsBoolean,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { PaginationQuery } from '../../common/pagination.js';
import { POSTCODE_RE } from '../../common/validation.js';
import { MessageStatus } from '../../database/entities.js';

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);

export class ContactDto {
  @ApiProperty() @Transform(trim) @IsString() @MinLength(2, { message: 'Please enter your name.' }) @MaxLength(120) name: string;
  @ApiProperty() @Transform(trim) @IsEmail({}, { message: 'Please enter a valid email address.' }) @MaxLength(160) email: string;
  @ApiPropertyOptional() @IsOptional() @Transform(trim) @IsString() @MaxLength(30) phone?: string;
  @ApiProperty() @Transform(trim) @IsString() @MinLength(10, { message: 'Please write a short message (at least 10 characters).' }) @MaxLength(5000) message: string;
  @ApiProperty() @Equals(true, { message: 'Please agree so we can reply to you.' }) consent: true;
  /** Spam trap: must be empty. */
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(200) website?: string;
}

export class MessageQuery extends PaginationQuery {
  @ApiPropertyOptional({ enum: MessageStatus }) @IsOptional() @IsEnum(MessageStatus) status?: MessageStatus;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) q?: string;
}

export class UpdateMessageDto {
  @ApiPropertyOptional({ enum: MessageStatus }) @IsOptional() @IsEnum(MessageStatus) status?: MessageStatus;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(4000) staff_note?: string;
}

export class SubscribeDto {
  @ApiProperty() @Transform(trim) @IsEmail({}, { message: 'Please enter a valid email address.' }) @MaxLength(160) email: string;
  @ApiPropertyOptional() @IsOptional() @Transform(trim) @Matches(POSTCODE_RE, { message: 'Please enter a valid UK postcode.' }) postcode?: string;
  @ApiPropertyOptional() @IsOptional() @Transform(trim) @IsString() @MaxLength(60) firstName?: string;
  @ApiProperty() @Equals(true, { message: 'Please agree to receive job alerts.' }) consent: true;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(200) website?: string;
}

export class UnsubscribeDto {
  @ApiProperty() @IsString() @MinLength(20) @MaxLength(100) token: string;
}

export class SubscriberQuery extends PaginationQuery {
  @ApiPropertyOptional() @IsOptional() @Transform(({ value }) => value === 'true' || value === true) @IsBoolean() active?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) q?: string;
}
