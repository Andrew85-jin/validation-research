import {
  IsEmail,
  IsOptional,
  IsString,
  Length,
  Matches,
} from 'class-validator';
import { Transform } from 'class-transformer';

function trimString(value: unknown): unknown {
  if (typeof value !== 'string') {
    return value;
  }

  return value.trim();
}

function normalizePhone(value: unknown): unknown {
  if (typeof value !== 'string') {
    return value;
  }

  return value.trim() === '' ? undefined : value.trim();
}

export class CreateCandidateDto {
  @Transform(({ value }) => trimString(value))
  @IsString({ message: "Ім'я повинно бути рядком" })
  @Length(2, 50, {
    message: "Ім'я повинно містити від 2 до 50 символів",
  })
  firstName!: string;

  @Transform(({ value }) => trimString(value))
  @IsString({ message: 'Прізвище повинно бути рядком' })
  @Length(2, 50, {
    message: 'Прізвище повинно містити від 2 до 50 символів',
  })
  lastName!: string;

  @Transform(({ value }) => trimString(value))
  @IsString()
  @IsEmail({}, { message: 'Невірний формат електронної пошти' })
  email!: string;

  @IsOptional()
  @Transform(({ value }) => normalizePhone(value))
  @IsString()
  @Matches(/^\+?[0-9\s()-]{7,20}$/, {
    message: 'Невірний формат номера телефону',
  })
  phone?: string;
}
