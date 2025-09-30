import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/users/users.service';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}

  async signIn(loginDto: LoginDto): Promise<any> {
    const user: User | null = await this.userService.findOneByEmail(
      loginDto.email,
    );

    if (user) {
      const isMatch = await bcrypt.compare(
        loginDto.password,
        user.password,
      );

      if (!isMatch) throw new UnauthorizedException();

      const payload = { sub: user.id, email: user.email };
      const accessToken = await this.jwtService.signAsync(payload, {
        secret: process.env.JWT_SECRET,
        // expiresIn: '15m',
      });
      const refreshToken = {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: '7d',
      };
      return { accessToken, refreshToken };
    }
  }

  async verifyRefreshToken(token: string) {
    try {
      const decoded = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_REFRESH_SECRET,
      });
      return decoded;
    } catch (err) {
      return null;
    }
  }
}
