import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import authConfig from '../config/auth.config';

@Injectable()
export class JwtProvider {
  constructor(
    private readonly jwtService: JwtService,
    @Inject(authConfig.KEY)
    private readonly authConfiguration: ConfigType<typeof authConfig>,
  ) {}
  async generateToken(data: Object) {
    return this.jwtService.signAsync(data, {
      secret: this.authConfiguration.secret,
      expiresIn: this.authConfiguration.expiresIn,
      audience: this.authConfiguration.audience,
      issuer: this.authConfiguration.issuer,
    });
  }

  async verify(token: string) {
    await this.jwtService.verifyAsync(token, {
      secret: this.authConfiguration.secret,
      audience: this.authConfiguration.audience,
      issuer: this.authConfiguration.issuer,
    });
  }
}
