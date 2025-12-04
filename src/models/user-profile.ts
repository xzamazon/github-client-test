/**
 * User profile model
 */

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  lastLogin?: Date;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  notifications: boolean;
  language: string;
}

export class UserProfileManager {
  private profiles: Map<string, UserProfile> = new Map();

  /**
   * Create a new user profile
   */
  createProfile(profile: UserProfile): void {
    this.profiles.set(profile.id, profile);
  }

  /**
   * Get a user profile by ID
   */
  getProfile(id: string): UserProfile | undefined {
    return this.profiles.get(id);
  }

  /**
   * Update user profile
   */
  updateProfile(id: string, updates: Partial<UserProfile>): boolean {
    const profile = this.profiles.get(id);
    if (!profile) return false;

    this.profiles.set(id, { ...profile, ...updates });
    return true;
  }

  /**
   * Delete a user profile
   */
  deleteProfile(id: string): boolean {
    return this.profiles.delete(id);
  }

  /**
   * Get all profiles
   */
  getAllProfiles(): UserProfile[] {
    return Array.from(this.profiles.values());
  }

  /**
   * Get profiles by role
   */
  getProfilesByRole(role: UserRole): UserProfile[] {
    return this.getAllProfiles().filter(profile => profile.role === role);
  }
}
