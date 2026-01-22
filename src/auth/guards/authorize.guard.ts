import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtProvider } from '../provider/jwt.provider';

@Injectable()
export class AuthorizeGuard implements CanActivate {
  constructor(private readonly jwtProvider: JwtProvider) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: Request = context.switchToHttp().getRequest();

    const token = request.headers.authorization?.split(' ')[1];

    if (!token) return false;
    let payload;
    try {
      payload = await this.jwtProvider.verify(token);
    } catch (error) {
      throw new UnauthorizedException(error.message);
    }
    request['user'] = payload;
    return true;
  }
}
