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
import { User } from 'src/users/user.entity';
import RefreshTokenDto from './dto/refresh-token.dto';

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
      email: newUser.email,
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
    const [token, refreshToken] = await this.generateTokens(user);

    return {
      user,
      token,
      refreshToken,
    };
  }
  public async refreshToken(refreshTokenDto: RefreshTokenDto) {
    // verify the refresh token
    const { sub } = await this.jwtProvider.verify(refreshTokenDto.refreshToken);
    // find the user using the user id
    const user = await this.usersServices.getUserById(sub);

    // generate access token and refresh token
    return this.generateTokens(user);
  }

  private async generateTokens(user: User) {
    const token = await this.jwtProvider.generateToken({
      sub: user.id,
      email: user.email,
    });
    const refreshToken = await this.jwtProvider.generateToken(
      {
        sub: user.id,
      },
      'refreshTokenExpiresIn',
    );
    return [token, refreshToken];
  }
}
