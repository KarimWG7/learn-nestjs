import {
  forwardRef,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import authConfig from './config/auth.config';
import { UsersService } from 'src/users/users.service';
import CreateUserDto from 'src/users/dtos/create-user.dto';
import LoginDto from './dto/login.dto';
import { HashingProvider } from './provider/hashing.provider';
import { JwtService } from '@nestjs/jwt';
import { JwtProvider } from './provider/jwt.provider';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersServices: UsersService,
    private readonly hashingProvider: HashingProvider,
    private readonly jwtProvider: JwtProvider,
  ) {}

  public async signup(createUserDto: CreateUserDto) {
    const newUser = await this.usersServices.createUser(createUserDto);
    const token = await this.jwtProvider.generateToken({
      sub: newUser.id,
      userName: newUser.userName,
    });

    return {
      user: newUser,
      token,
    };
  }

  public async login(credentials: LoginDto) {
    const user = await this.usersServices.getUserByUserName(
      credentials.userName,
    );
    const correctPassword = await this.hashingProvider.comparePassword(
      credentials.password,
      user.password,
    );
    if (!correctPassword) throw new UnauthorizedException('Wrong password');

    const token = await this.jwtProvider.generateToken({
      sub: user.id,
      userName: user.userName,
    });
    return {
      user,
      token,
    };
  }
}
