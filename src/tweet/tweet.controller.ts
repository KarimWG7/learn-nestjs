import { Controller, Get, Param } from '@nestjs/common';
import { Tweet, TweetService } from './tweet.service';
import { UsersService } from 'src/users/users.service';

@Controller('tweet')
export class TweetController {
  constructor(private readonly tweetService: TweetService) {}

  // @Get('{/:userId}')
  // getTweets(@Param('userId') userId?: number) {
  //   let user;
  //   if (userId !== undefined || !isNaN(userId))
  //     user = this.usersService.getUserById(userId);
  //   const tweets = this.tweetService.getAllTweets(userId).map((tweet) => ({
  //     ...tweet,
  //     userName: user?.name,
  //   }));
  //   return {
  //     status: 'success',
  //     data: { tweets },
  //   };
  // }
}
