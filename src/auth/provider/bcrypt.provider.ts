import { Injectable } from '@nestjs/common';
import { HashingProvider } from './hashing.provider';
import * as bcrypt from 'bcrypt';

@Injectable()
export class BcryptProvider extends HashingProvider {
  public async hashPassword(password: string | Buffer): Promise<string> {
    // generate the salt
    const salt = await bcrypt.genSalt();

    // hasing the password
    return bcrypt.hash(password, salt);
  }

  public async comparePassword(
    plainPassword: string | Buffer,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
}
