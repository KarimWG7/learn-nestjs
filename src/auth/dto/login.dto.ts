import { IsNotEmpty, IsString } from 'class-validator';

export default class LoginDto {
  @IsString()
  @IsNotEmpty({ message: 'Username is required' })
  userName: string;

  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  password: string;
}
