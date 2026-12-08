import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';

export class FaqDto {
  @ApiProperty() @IsString() @MinLength(3) @MaxLength(300) q: string;
  @ApiProperty() @IsString() @MinLength(3) @MaxLength(4000) a: string;
  @ApiPropertyOptional() @IsOptional() @Type(() => Number) @IsInt() sort_order?: number;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() published?: boolean;
}
export class UpdateFaqDto extends PartialType(FaqDto) {}

export class TestimonialDto {
  @ApiProperty() @IsString() @MinLength(10) @MaxLength(1000) quote: string;
  @ApiProperty() @IsString() @MinLength(2) @MaxLength(80) name: string;
  @ApiProperty() @IsString() @MinLength(2) @MaxLength(120) role: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(40) color?: string;
  @ApiPropertyOptional() @IsOptional() @Type(() => Number) @IsInt() sort_order?: number;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() published?: boolean;
}
export class UpdateTestimonialDto extends PartialType(TestimonialDto) {}

export class CompanyDto {
  @ApiProperty() @IsString() @MaxLength(120) name: string;
  @ApiProperty() @IsString() @MaxLength(60) short: string;
  @ApiProperty() @IsString() @MaxLength(40) phone: string;
  @ApiProperty({ example: 'tel:+441210000000' }) @IsString() @MaxLength(40) phoneHref: string;
  @ApiProperty() @IsEmail() email: string;
  @ApiProperty({ type: [String] }) @IsArray() @ArrayMaxSize(8) @IsString({ each: true }) @MaxLength(120, { each: true }) address: string[];

  @ApiProperty({ description: 'Pairs of [day, hours]', example: [['Monday – Friday', '8:30am – 6:00pm']] })
  @IsArray()
  @ArrayMaxSize(10)
  hours: [string, string][];
}

export class StatDto {
  @ApiProperty() @Type(() => Number) @IsInt() value: number;
  @ApiProperty() @IsString() @MaxLength(10) suffix: string;
  @ApiProperty() @IsString() @MaxLength(80) label: string;
}

export class StatsDto {
  @ApiProperty({ type: [StatDto] })
  @IsArray()
  @ArrayMaxSize(8)
  @ValidateNested({ each: true })
  @Type(() => StatDto)
  items: StatDto[];
}
