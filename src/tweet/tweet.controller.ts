import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TweetService } from './tweet.service';
import { UsersService } from 'src/users/users.service';
import CreateTweetDto from './dto/create-tweet.dto';
import UpdateTweetDto from './dto/update-tweet.dto';

@Controller('tweet')
export class TweetController {
  constructor(private readonly tweetService: TweetService) {}

  @Get('/:userId')
  public async getTweets(@Param('userId', ParseIntPipe) userId: number) {
    const tweets = await this.tweetService.getUserTweets(userId);
    return {
      status: 'success',
      data: { tweets },
    };
  }
  @Get()
  public async getAllTweets(
    @Query('limit', new DefaultValuePipe(50), ParseIntPipe) limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
  ) {
    const tweets = await this.tweetService.getAllTweets(limit, page);
    return {
      status: 'success',
      count: tweets.length,
      data: { tweets },
    };
  }

  @Post()
  public async createTweet(@Body() createTweetDto: CreateTweetDto) {
    const tweet = await this.tweetService.createTweet(createTweetDto);
    return {
      status: 'success',
      message: 'Tweet is created successfully',
      data: { tweet },
    };
  }

  @Patch(':id')
  async updateTweet(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTweetDto: UpdateTweetDto,
  ) {
    const tweet = await this.tweetService.updateTweet(updateTweetDto, id);
    return {
      status: 'success',
      message: `Tweet with ID ${id} updated successfully`,
      data: { tweet },
    };
  }

  @Delete(':id')
  async deleteTweet(@Param('id', ParseIntPipe) tweetId) {
    const deleted = await this.tweetService.deleteTweet(tweetId);
    return {
      status: 'success',
      message: `Tweet with ${tweetId} is deleted successfully`,
      data: {
        id: tweetId,
        deleted: Boolean(deleted),
      },
    };
  }
}
