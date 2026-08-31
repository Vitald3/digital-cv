import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { Profile } from './profile.model.js';

@Injectable()
export class ProfileService {
  constructor(private prisma: PrismaService) {}

  async getProfile(): Promise<Profile | null> {
    // Assuming we just return the first profile as the digital CV belongs to one person
    return this.prisma.profile.findFirst({
      include: {
        links: true,
        skills: true,
        experience: true,
        projects: true,
      },
    }) as unknown as Profile;
  }
}
