import { IsNotEmpty, IsString } from 'class-validator';

export default class CreateHashtagDto {
  @IsString()
  @IsNotEmpty({ message: 'Hashtage name is required' })
  name: string;
}
