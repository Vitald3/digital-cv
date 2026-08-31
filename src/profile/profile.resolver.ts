import { Resolver, Query } from '@nestjs/graphql';
import { Profile } from './profile.model.js';
import { ProfileService } from './profile.service.js';

@Resolver(() => Profile)
export class ProfileResolver {
  constructor(private profileService: ProfileService) {}

  @Query(() => Profile, { nullable: true })
  async profile(): Promise<Profile | null> {
    return this.profileService.getProfile();
  }
}
