import { ConflictException } from '@nestjs/common';

export default class UserAlreadyExistsException extends ConflictException {
  constructor(fieldName: string, fieldValue: string) {
    super(`User with ${fieldName}: ${fieldValue} already exists`);
  }
}
