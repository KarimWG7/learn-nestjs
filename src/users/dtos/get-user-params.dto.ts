import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';

export default class GetUserParams {
  @Transform(({ value }) => {
    if (value === undefined || value === null) return undefined;
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
      const v = value.toLowerCase().trim();
      if (v === 'true' || v === '1') return true;
      if (v === 'false' || v === '0') return false;
    }
    if (typeof value === 'number') {
      return value === 1;
    }
    return undefined;
  })
  @IsBoolean()
  @IsOptional()
  isMarried?: boolean;
}
