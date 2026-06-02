import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

export interface GoogleProfile {
  email: string;
  name: string;
  avatar: string;
}

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  /**
   * Find a user by email. If they don't exist, create them.
   * If they do exist, update name & avatar to reflect any Google profile changes.
   */
  async findOrCreate(profile: GoogleProfile): Promise<User> {
    let user = await this.userRepo.findOne({ where: { email: profile.email } });

    if (!user) {
      user = this.userRepo.create({
        email: profile.email,
        name: profile.name,
        avatar: profile.avatar,
        templates: [],
      });
    } else {
      // Keep name & avatar in sync with Google
      user.name = profile.name;
      user.avatar = profile.avatar;
    }

    return this.userRepo.save(user);
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { id } });
  }
}
