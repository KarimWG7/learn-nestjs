import { IntersectionType } from '@nestjs/mapped-types';
import { IsDate, IsOptional } from 'class-validator';
import { IsAfter } from 'src/common/pagination/decorators/is-after.decorator';
import PaginationQueryDto from 'src/common/pagination/dto/pagination-query.dto';

class GetTweetsBaseDto {
  @IsOptional()
  @IsDate()
  startDate?: Date;

  @IsOptional()
  @IsDate()
  @IsAfter('startDate', { message: 'endDate must be after startDate' })
  endDate?: Date;
}

export default class GetTweetsQueryDto extends IntersectionType(
  GetTweetsBaseDto,
  PaginationQueryDto,
) {}
