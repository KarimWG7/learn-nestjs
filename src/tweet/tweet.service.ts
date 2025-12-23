import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import Tweet from './tweet.entity';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/users.service';
import CreateTweetDto from './dto/create-tweet.dto';
import { HashtagService } from 'src/hashtag/hashtag.service';
import UpdateTweetDto from './dto/update-tweet.dto';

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
      relations: {
        hashtags: true,
      },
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

  async getTweetById(tweetId: number): Promise<Tweet> {
    const tweet = await this.tweetRepository.findOne({
      where: { id: tweetId },
      relations: {
        hashtags: true,
      },
    });
    if (!tweet) {
      throw new NotFoundException('Tweet not found');
    }
    return tweet;
  }

  async updateTweet(updateTweetDto: UpdateTweetDto, tweetId: number) {
    const tweet = await this.getTweetById(tweetId);

    let hashtags = tweet.hashtags;
    if (Array.isArray(updateTweetDto.hashtags)) {
      hashtags = await this.hashtagService.findHashtags(
        updateTweetDto.hashtags || [],
      );
    }

    const updatedTweet = Object.assign(tweet, { ...updateTweetDto, hashtags });
    return this.tweetRepository.save({ ...updatedTweet });
  }

  async deleteTweet(tweetId: number) {
    const tweet = await this.getTweetById(tweetId);
    await this.tweetRepository.remove(tweet);
    return true;
  }
}
