import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import CreateUserDto from 'src/users/dtos/create-user.dto';
import LoginDto from './dto/login.dto';
import AllowAnonymous from './decorators/allow-anonymous.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('login')
  @AllowAnonymous()
  @HttpCode(HttpStatus.OK)
  async login(@Body() credentials: LoginDto) {
    const data = await this.authService.login(credentials);
    return {
      status: 'success',
      data: { user: data.user },
      message: 'User logged in successfully',
      token: data.token,
    };
  }

  @Post('signup')
  @AllowAnonymous()
  public async signup(@Body() signupDto: CreateUserDto) {
    const data = await this.authService.signup(signupDto);
    return {
      status: 'success',
      data: {
        user: data.user,
      },
      message: 'User is created successfully',
      token: data.token,
    };
  }
}
