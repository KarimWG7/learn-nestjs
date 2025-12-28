import { Injectable, NotFoundException } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import Hashtag from './hashtag.entity';
import { InjectRepository } from '@nestjs/typeorm';
import CreateHashtagDto from './dto/create-hashtag.dto';
import PaginationQueryDto from 'src/common/pagination/dto/pagination-query.dto';

@Injectable()
export class HashtagService {
  constructor(
    @InjectRepository(Hashtag)
    private readonly hashtagRepository: Repository<Hashtag>,
  ) {}

  async createHashtag(createHashtagDto: CreateHashtagDto) {
    const existing = await this.hashtagRepository
      .createQueryBuilder('hashtag')
      .withDeleted()
      .where('hashtag.name = :name', { name: createHashtagDto.name })
      .getOne();

    if (existing && existing.deletedAt) {
      await this.hashtagRepository.restore(existing.id); // removes deletedAt
      existing.deletedAt = null;
      return existing;
    }

    const hashtag = this.hashtagRepository.create(createHashtagDto);
    return this.hashtagRepository.save(hashtag);
  }

  getHashtags({ limit, page }: PaginationQueryDto) {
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
  async getHashtagById(id: number): Promise<Hashtag> {
    const hashtag = await this.hashtagRepository.findOneBy({ id });
    if (!hashtag)
      throw new NotFoundException(`Hashtag with id ${id} is not found`);

    return hashtag;
  }

  async deleteHashtag(id: number) {
    const hashtag = await this.getHashtagById(id);
    await this.hashtagRepository.remove(hashtag);
    return true;
  }
  async softDeleteHashtag(id: number) {
    const hashtag = await this.getHashtagById(id);
    await this.hashtagRepository.softRemove(hashtag);
    return true;
  }
}
