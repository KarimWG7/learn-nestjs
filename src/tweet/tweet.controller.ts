import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import { TweetService } from './tweet.service';
import CreateTweetDto from './dto/create-tweet.dto';
import UpdateTweetDto from './dto/update-tweet.dto';
import GetTweetsQueryDto from './dto/get-tweets-query.dto';
import { REQUEST_USER_KERY } from 'src/constants/constants';
import ActiveUser from 'src/auth/decorators/active-user.decorator';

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
  public async getAllTweets(@Query() getTweetsQueryDto: GetTweetsQueryDto) {
    const tweetsData = await this.tweetService.getAllTweets(getTweetsQueryDto);
    return {
      status: 'success',
      count: tweetsData.data.length,
      data: tweetsData.data,
      meta: tweetsData.meta,
      links: tweetsData.links,
    };
  }

  @Post()
  public async createTweet(
    @Body() createTweetDto: CreateTweetDto,
    @ActiveUser('sub') userId: number,
  ) {
    const tweet = await this.tweetService.createTweet(createTweetDto, userId);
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
