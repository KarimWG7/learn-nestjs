import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export default class CreateTweetDto {
  @IsString()
  @IsNotEmpty({ message: 'Tweet text cannot be empty' })
  text: string;

  @IsString()
  @IsOptional()
  image?: string;

  @IsNumber()
  @IsNotEmpty({ message: 'User ID is required' })
  userId: number;

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  hashtags?: number[];
}
