import {
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  public async getAllProfiles(
    @Param('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Param('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
  ) {
    const profiles = await this.profileService.getProfiles(limit, page);
    return {
      status: 'success',
      count: profiles.length,
      data: {
        profiles,
      },
    };
  }
}
