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

@Injectable()
export class AuthService {
  constructor(
    @Inject(authConfig.KEY)
    private readonly authConfiguration: ConfigType<typeof authConfig>,
    @Inject(forwardRef(() => UsersService))
    private readonly usersServices: UsersService,
    private readonly hashingProvider: HashingProvider,
  ) {}

  public async signup(createUserDto: CreateUserDto) {
    return this.usersServices.createUser(createUserDto);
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

    return user;
  }
}
