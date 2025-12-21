import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { TweetService } from './tweet.service';
import { UsersService } from 'src/users/users.service';
import CreateTweetDto from './dto/create-tweet.dto';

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
    console.log(limit, page);
    const tweets = await this.tweetService.getAllTweets(limit, page);
    return {
      status: 'success',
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
}
