import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Profile } from './profile.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(Profile)
    private readonly profileRepository: Repository<Profile>,
  ) {}

  async getProfiles(limit: number, page: number) {
    return this.profileRepository.find({
      skip: limit * (page - 1),
      take: limit,
      relations: {
        user: true,
      },
    });
  }
}
