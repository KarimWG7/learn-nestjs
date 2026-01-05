import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import CreateUserDto from './dtos/create-user.dto';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import UpdateUserDto from './dtos/update-user.dto';
import PaginationQueryDto from 'src/common/pagination/dto/pagination-query.dto';
import { PaginationProvider } from 'src/common/pagination/pagination.provider';
import Paginated from 'src/common/pagination/paginator.interface';
import { HashingProvider } from 'src/auth/provider/hashing.provider';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepositry: Repository<User>,
    private readonly paginationProvider: PaginationProvider,
    @Inject(forwardRef(() => HashingProvider))
    private readonly hashingProvider: HashingProvider,
  ) {}

  async getAllUsers(
    paginationQueryDto: PaginationQueryDto,
  ): Promise<Paginated<User>> {
    return this.paginationProvider.paginateQuery<User>(
      paginationQueryDto,
      this.userRepositry,
      null,
      {
        relations: {
          profile: true,
        },
      },
    );
  }

  private async checkIfUserExist(
    userDto: CreateUserDto,
  ): Promise<keyof CreateUserDto | undefined> {
    let exists: boolean = await this.userRepositry.existsBy({
      userName: userDto.userName,
    });
    if (exists) return 'userName';
    exists = await this.userRepositry.existsBy({
      email: userDto.email,
    });
    if (exists) return 'email';
  }

  async createUser(userDto: CreateUserDto): Promise<User> {
    const hashedPassword = await this.hashingProvider.hashPassword(
      userDto.password,
    );
    userDto.password = hashedPassword;
    userDto.profile = userDto.profile ?? {};
    const newUser = this.userRepositry.create(userDto);

    return this.userRepositry.save(newUser);
  }

  async getUserById(id: number): Promise<User> {
    const user = await this.userRepositry.findOneBy({ id });
    if (!user) {
      throw new NotFoundException('User with this id does not exist');
    }
    return user;
  }

  async getUserByUserName(userName: string): Promise<User> {
    const user = await this.userRepositry.findOneBy({ userName });
    if (!user) {
      throw new UnauthorizedException("User doesn't exist");
    }
    return user;
  }

  async updateUser(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.getUserById(id);
    Object.assign(user, updateUserDto);
    return this.userRepositry.save(user);
  }

  async deleteUser(id: number): Promise<boolean> {
    const user = await this.getUserById(id);
    await this.userRepositry.delete(user.id);
    return true;
  }
}
