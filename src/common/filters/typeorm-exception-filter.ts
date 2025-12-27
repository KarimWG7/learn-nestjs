import {
  Catch,
  ExceptionFilter,
  ArgumentsHost,
  ConflictException,
  BadRequestException,
  InternalServerErrorException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { mapPostgresError } from '../database/db-exception.mapper';

@Catch(QueryFailedError)
export class TypeOrmExceptionFilter implements ExceptionFilter {
  catch(
    exception: QueryFailedError & { code?: string; column?: string },
    host: ArgumentsHost,
  ) {
    mapPostgresError(exception);
  }
}
