import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import CreateProfileDto from 'src/profile/dto/create-profile.dto';

export default class CreateUserDto {
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Email must be valid' })
  @MaxLength(100, { message: 'Email is too long' })
  email: string;

  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password is too short' })
  @IsString()
  password: string;

  @IsNotEmpty({ message: 'userName is required' })
  @IsString()
  @MaxLength(100, { message: 'userName must be less than 100 characters' })
  userName: string;

  @IsOptional()
  profile: CreateProfileDto | null;
}
