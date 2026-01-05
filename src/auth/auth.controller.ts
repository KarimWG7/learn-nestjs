import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  ApiBody,
  ApiOperation,
  ApiProperty,
  ApiResponse,
} from '@nestjs/swagger';
import CreateUserDto from 'src/users/dtos/create-user.dto';
import LoginDto from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() credentials: LoginDto) {
    const user = await this.authService.login(credentials);
    return {
      status: 'success',
      data: user,
      message: 'User logged in successfully',
    };
  }

  @Post('signup')
  public async signup(@Body() signupDto: CreateUserDto) {
    const newUser = await this.authService.signup(signupDto);
    return {
      status: 'success',
      data: {
        user: newUser,
      },
    };
  }
}
