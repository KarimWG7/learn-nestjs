import {
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
  ServiceUnavailableException,
} from '@nestjs/common';

export const mapPostgresError = (error: any): never => {
  switch (error.code) {
    case '23505': // unique_violation
      throw new ConflictException(extractDetail(error) || 'Duplicate value');

    case '23503': // foreign_key_violation
      throw new BadRequestException(
        extractDetail(error) || 'Invalid reference',
      );

    case '23502': // not_null_violation
      throw new BadRequestException(`Missing required field: ${error.column}`);

    case '23514': // check_violation
      throw new BadRequestException(extractDetail(error) || 'Invalid data');

    case '08006':
    case '57P01': // connection errors
      throw new ServiceUnavailableException('Database connection error');

    default:
      throw new InternalServerErrorException('Database error');
  }
};

function extractDetail(error: any): string | null {
  if (!error.detail) return null;
  const regex = /Key \("?(.+?)"?\)=\((.+?)\)\s*(.+)/;
  const match = error.detail.match(regex);
  const [_, key, value, message]: string[] = match;
  return `${key} with value ${value} ${message}`;
}

// interface PgErrorDetail {
//   key: string | null;
//   value: string | null;
//   message: string;
// }
//
// export function extractDetail(error: any): PgErrorDetail {
//   if (!error.detail) {
//     return {
//       key: null,
//       value: null,
//       message: 'Database constraint violation',
//     };
//   }

//   // Example:
//   // Key (email)=(test@test.com) already exists.
//   const regex = /Key \("?(.+?)"?\)=\((.+?)\)\s*(.+)/;
//   const match = error.detail.match(regex);

//   if (!match) {
//     return {
//       key: null,
//       value: null,
//       message: error.detail,
//     };
//   }

//   const [, key, value, message] = match;

//   return {
//     key,
//     value,
//     message: message.trim(),
//   };
// }
