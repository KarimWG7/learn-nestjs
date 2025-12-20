import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import CreateUserDto from './dtos/create-user.dto';
import GetUserParams from './dtos/get-user-params.dto';
import UpdateUserDto from './dtos/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createUser(@Body() user: CreateUserDto) {
    const newUser = await this.usersService.createUser(user);
    return {
      status: 'success',
      data: {
        user: newUser,
      },
    };
  }

  @Get()
  async getUsers(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
  ) {
    const users = await this.usersService.getAllUsers(limit, page);
    return {
      status: 'success',
      count: users.length,
      data: {
        users,
      },
    };
  }

  @Get(':id')
  async getUserById(@Param('id', ParseIntPipe) id: number) {
    const user = await this.usersService.getUserById(id);
    return {
      status: 'success',
      data: {
        user,
      },
    };
  }

  @Patch(':id')
  async updateUser(
    @Body() body: UpdateUserDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    const updatedUser = await this.usersService.updateUser(+id, body);
    return {
      status: 'success',
      message: 'User is updated successfully',
      data: { user: updatedUser },
    };
  }

  @Delete(':id')
  async deleteUser(@Param('id', ParseIntPipe) id: number) {
    const result = await this.usersService.deleteUser(id);
    return {
      status: 'success',
      message: 'User is deleted successfully',
      data: { deleted: result },
    };
  }
}
