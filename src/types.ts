export type NavSection = 'explore' | 'create' | 'chat' | 'radar' | 'profile';

export type PlanCategory = 'Atardecer' | 'Nocturno' | 'Amanecer';

export type DifficultyLevel = 'Fácil' | 'Media' | 'Exigente';

export type FilterOption = 'todos' | 'atardecer' | 'nocturno' | 'cerca' | 'hoy';

export type PixelAvatarId =
  | 'scout'
  | 'stargazer'
  | 'barista'
  | 'photographer'
  | 'cyclist'
  | 'nightcat';

export interface UserProfile {
  id: string;
  username: string;
  avatarId: PixelAvatarId;
  neighborhood: string;
  bio: string;
  isGuest?: boolean;
}

export interface Viewpoint {
  id: string;
  name: string;
  zone: string;
  distanceKm: number;
  elevationM: number;
  difficulty: DifficultyLevel;
  description: string;
  bestMoment: PlanCategory;
  highlights: string;
  /** Coordinates in percentage (0-100) for the retro radar map */
  mapX: number;
  mapY: number;
  sceneVariant: 'city' | 'mountain' | 'coast' | 'forest' | 'observatory';
}

export interface AttendeeSummary {
  id: string;
  username: string;
  avatarId: PixelAvatarId;
  neighborhood: string;
  role?: 'Anfitrión' | 'Explorador';
}

export interface MeetupPlan {
  id: string;
  viewpointId: string;
  viewpointName: string;
  zone: string;
  distanceKm: number;
  title: string;
  date: string; // YYYY-MM-DD
  dateLabel: string;
  time: string;
  category: PlanCategory;
  difficulty: DifficultyLevel;
  maxAttendees: number;
  attendees: AttendeeSummary[];
  description: string;
  toBring: string;
  creatorId: string;
  creatorName: string;
  isToday?: boolean;
}

export interface ChatMessage {
  id: string;
  planId: string;
  senderId: string;
  senderName: string;
  senderAvatar: PixelAvatarId;
  text: string;
  timestamp: string;
  isSystem?: boolean;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: 'sunset' | 'moon' | 'compass' | 'coffee' | 'lantern' | 'star';
  requirementText: string;
}
