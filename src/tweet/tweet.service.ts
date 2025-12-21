import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import Tweet from './tweet.entity';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/users.service';
import CreateTweetDto from './dto/create-tweet.dto';
import { HashtagService } from 'src/hashtag/hashtag.service';

@Injectable()
export class TweetService {
  constructor(
    @InjectRepository(Tweet)
    private readonly tweetRepository: Repository<Tweet>,
    private readonly usersService: UsersService,
    private readonly hashtagService: HashtagService,
  ) {}

  async getUserTweets(userId?: number): Promise<Tweet[]> {
    await this.usersService.getUserById(userId);
    return this.tweetRepository.find({
      where: userId ? { user: { id: userId } } : {},
    });
  }
  getAllTweets(limit: number, page: number): Promise<Tweet[]> {
    return this.tweetRepository.find({
      skip: limit * (page - 1),
      take: limit,
      loadRelationIds: true,
    });
  }

  async createTweet(createTweetDto: CreateTweetDto) {
    // find user with the given userId
    const user = await this.usersService.getUserById(createTweetDto.userId);
    let hashtags = [];
    if (
      Array.isArray(createTweetDto.hashtags) &&
      createTweetDto.hashtags.length > 0
    ) {
      hashtags = await this.hashtagService.findHashtags(
        createTweetDto.hashtags,
      );
    }

    // create a tweet
    const newTweet = this.tweetRepository.create({
      ...createTweetDto,
      hashtags,
      user,
    });
    // save the tweet
    return this.tweetRepository.save(newTweet);
  }
}
