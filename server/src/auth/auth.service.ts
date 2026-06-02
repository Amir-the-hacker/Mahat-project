import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService, GoogleProfile } from '../user/user.service';
import { User } from '../user/user.entity';
import { JwtPayload } from './dto/jwt-payload.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Called by the Google strategy after successful OAuth.
   * Creates or updates the user in the database.
   */
  async validateGoogleUser(profile: GoogleProfile): Promise<User> {
    return this.userService.findOrCreate(profile);
  }

  /**
   * Signs and returns a JWT access token for the given user.
   */
  signJwt(user: User): string {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
    };

    return this.jwtService.sign(payload);
  }
}
