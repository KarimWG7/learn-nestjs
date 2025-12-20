import { Injectable } from '@nestjs/common';

export interface Tweet {
  id: Number;
  userId: Number;
  content: String;
}

@Injectable()
export class TweetService {
  tweets: Tweet[] = [
    { id: 1, userId: 1, content: 'Hello World' },
    { id: 2, userId: 0, content: 'NestJS is great!' },
    { id: 3, userId: 1, content: 'I love programming' },
  ];

  getAllTweets(userId?: number): Tweet[] {
    if (userId !== undefined && !isNaN(userId)) {
      return this.tweets.filter((tweet) => tweet.userId === userId);
    }
    return this.tweets;
  }
}
