import { PartialType } from '@nestjs/mapped-types';
import CreateTweetDto from './create-tweet.dto';

export default class UpdateTweetDto extends PartialType(CreateTweetDto) {}
