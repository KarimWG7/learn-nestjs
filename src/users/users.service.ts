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
import { Profile } from 'src/profile/profile.entity';
import CreateProfileDto from 'src/profile/dto/create-profile.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepositry: Repository<User>,

    @InjectRepository(Profile)
    private readonly profileRepositry: Repository<Profile>,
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

  async createUser(userDto: CreateUserDto): Promise<User> {
    const existedUser = await this.userRepositry.existsBy({
      email: userDto.email,
    });
    if (existedUser)
      throw new ConflictException('User with this email already exists!!');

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
    if (!user) {
      throw new NotFoundException('User with this id does not exist');
    }
    Object.assign(user, updateUserDto);
    return this.userRepositry.save(user);
  }

  async deleteUser(id: number): Promise<boolean> {
    console.log('Deleting user with id:', id);
    const user = await this.getUserById(id);
    console.log('Found user:', user);
    await this.userRepositry.delete(user.id);
    if (user.profile) await this.profileRepositry.delete(user.profile.id);
    return true;
  }
}
