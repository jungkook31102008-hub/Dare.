
export type LevelOfStudy = 'Bachelor\'s' | 'Master\'s' | 'PhD';

export type ActiveTab = 'home' | 'search' | 'publish' | 'profile';

export interface AcademicField {
  id: string;
  name: string;
  category: 'Medicine' | 'Engineering' | 'Computing' | 'Business' | 'Sciences' | 'Arts' | 'SocialSciences' | 'Law';
  accentColor: string;
  bgColor: string;
  secondaryColor: string;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  university: string;
  level: LevelOfStudy;
  field: string;
  researchInterests: string[];
}

export interface Peer {
  id: string;
  firstName: string;
  lastName: string;
  university: string;
  level: LevelOfStudy;
  field: string;
  bio: string;
  researchFocus: string;
}

export interface AcademicPost {
  id: string;
  author: string;
  authorUniversity: string;
  field: string;
  title: string;
  content: string;
  timestamp: string;
  likes: number;
}
