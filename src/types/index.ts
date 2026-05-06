export type UserRole = 'customer' | 'admin';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  birthDate?: string;
  points: number;
  stamps: number; // 0 to 9, 10th is free
  membershipLevel: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  totalSpent: number;
  lastVisit?: string;
  favoriteProduct?: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  customerId: string;
  amount: number;
  pointsEarned: number;
  stampsEarned: number;
  type: 'purchase' | 'reward_redemption';
  description: string;
  date: string;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  image: string;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  image: string;
  isActive: boolean;
  type: 'discount' | 'gift' | 'special';
}
