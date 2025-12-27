import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import CreateUserDto from './dtos/create-user.dto';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import UpdateUserDto from './dtos/update-user.dto';
import UserAlreadyExistsException from 'src/common/custom-exceptions/user-already-exists.exception';
import { exist } from 'joi';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepositry: Repository<User>,
  ) {}

  getAllUsers(limit: number, page: number): Promise<User[]> {
    // I commented this part to use find method with skip and take options as it will make the eager loading work properly
    // return this.userRepositry
    //   .createQueryBuilder('user')
    //   .skip(limit * (page - 1))
    //   .take(limit)
    //   .getMany();

    return this.userRepositry.find({
      skip: limit * (page - 1),
      take: limit,
      relations: {
        profile: true,
        // tweet: true,
      },
      // loadRelationIds: true,
    });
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
    // const existedUserFieldName = await this.checkIfUserExist(userDto);
    // if (existedUserFieldName)
    //   throw new UserAlreadyExistsException(
    //     existedUserFieldName,
    //     userDto[existedUserFieldName as string],
    //   );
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
