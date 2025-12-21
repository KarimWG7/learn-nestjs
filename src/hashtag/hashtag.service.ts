import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import Hashtag from './hashtag.entity';
import { InjectRepository } from '@nestjs/typeorm';
import CreateHashtagDto from './dto/create-hashtag.dto';

@Injectable()
export class HashtagService {
  constructor(
    @InjectRepository(Hashtag)
    private readonly hashtagRepository: Repository<Hashtag>,
  ) {}

  async createHashtag(createHashtagDto: CreateHashtagDto) {
    const hashtag = this.hashtagRepository.create(createHashtagDto);

    return this.hashtagRepository.save(hashtag);
  }

  getHashtags(limit: number, page: number) {
    return this.hashtagRepository.find({
      skip: limit * (page - 1),
      take: limit,
    });
  }

  public async findHashtags(hashtags: number[]) {
    return await this.hashtagRepository.find({
      where: { id: In(hashtags) },
    });
  }
}
