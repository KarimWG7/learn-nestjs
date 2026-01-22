import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtProvider } from '../provider/jwt.provider';
import { Reflector } from '@nestjs/core';
import { REQUEST_USER_KERY } from 'src/constants/constants';

@Injectable()
export class AuthorizeGuard implements CanActivate {
  constructor(
    private readonly jwtProvider: JwtProvider,
    private readonly reflector: Reflector,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride('isPublic', [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request: Request = context.switchToHttp().getRequest();

    const token = request.headers.authorization?.split(' ')[1];

    if (!token) return false;
    let payload;
    try {
      payload = await this.jwtProvider.verify(token);
    } catch (error) {
      throw new UnauthorizedException(error.message);
    }
    request[REQUEST_USER_KERY] = payload;
    return true;
  }
}
