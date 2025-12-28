import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { HashtagService } from './hashtag.service';
import CreateHashtagDto from './dto/create-hashtag.dto';
import PaginationQueryDto from 'src/common/pagination/dto/pagination-query.dto';

@Controller('hashtag')
export class HashtagController {
  constructor(private readonly hashtagService: HashtagService) {}

  @Get()
  public async getHashtags(@Query() paginationQueryDto: PaginationQueryDto) {
    const hashtags = await this.hashtagService.getHashtags(paginationQueryDto);
    return {
      status: 'success',
      count: hashtags.length,
      data: {
        hashtags,
      },
    };
  }

  @Post()
  public async createNewHashtag(@Body() createHashDto: CreateHashtagDto) {
    const hashtag = await this.hashtagService.createHashtag(createHashDto);
    return {
      status: 'success',
      message: 'Hashtag is created successfully',
      data: {
        hashtag,
      },
    };
  }

  @Delete(':id')
  public async deleteHashtag(@Param('id', ParseIntPipe) hashtagId: number) {
    const deleted = await this.hashtagService.deleteHashtag(hashtagId);
    return {
      status: 'success',
      message: `Hashtag with id ${hashtagId} is deleted`,
      data: {
        deleted: Boolean(deleted),
        id: hashtagId,
      },
    };
  }
  @Delete('soft-delete/:id')
  public async softDeleteHashtag(@Param('id', ParseIntPipe) hashtagId: number) {
    const deleted = await this.hashtagService.softDeleteHashtag(hashtagId);
    return {
      status: 'success',
      message: `Hashtag with id ${hashtagId} is deleted`,
      data: {
        deleted: Boolean(deleted),
        id: hashtagId,
      },
    };
  }
}
