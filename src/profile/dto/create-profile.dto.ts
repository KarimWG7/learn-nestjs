import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export default class CreateProfileDto {
  @IsOptional()
  @IsString({ message: 'first name must be a string' })
  @MinLength(2, { message: 'first name is too short' })
  @MaxLength(100, { message: 'first name is too long' })
  firstName?: string;

  @IsOptional()
  @IsString({ message: 'last name must be a string' })
  @MinLength(2, { message: 'last name is too short' })
  @MaxLength(100, { message: 'last name is too long' })
  lastName?: string;

  @IsOptional()
  @IsEnum(['male', 'female'], {
    message: 'Gender must be one of the following values: male - female',
  })
  gender?: 'male' | 'female';

  @IsOptional()
  @IsString()
  bio?: string;

  @IsOptional()
  @IsString()
  profileImage?: string;

  @IsOptional()
  @IsDate()
  dateOfBirth?: Date;
}
