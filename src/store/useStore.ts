import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { type Customer, type Transaction, type Campaign, type Reward } from '../types';

interface AppState {
  customers: Customer[];
  transactions: Transaction[];
  campaigns: Campaign[];
  rewards: Reward[];
  currentUser: Customer | null;
  showRewardToast: boolean;
  
  // Actions
  setShowRewardToast: (show: boolean) => void;
  setCustomers: (customers: Customer[]) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  setCurrentUser: (customer: Customer | null) => void;
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt' | 'points' | 'stamps' | 'membershipLevel' | 'totalSpent'>) => Customer;
  
  // Demo Helpers
  resetToDemo: () => void;
}

const DEMO_CUSTOMERS: Customer[] = [
  {
    id: '1',
    name: 'Ahmet Yılmaz',
    phone: '5551234567',
    birthDate: '1990-05-15',
    points: 840,
    stamps: 8,
    membershipLevel: 'Gold',
    totalSpent: 8400,
    lastVisit: '2026-05-05',
    favoriteProduct: 'Jum Special Burger',
    createdAt: '2026-01-01',
  },
  {
    id: '2',
    name: 'Ayşe Demir',
    phone: '5559876543',
    birthDate: '1995-10-20',
    points: 320,
    stamps: 3,
    membershipLevel: 'Silver',
    totalSpent: 2800,
    lastVisit: '2026-05-06',
    favoriteProduct: 'Cheeseburger',
    createdAt: '2026-02-15',
  },
  {
    id: '3',
    name: 'Can Erten',
    phone: '5552223344',
    birthDate: '1988-12-01',
    points: 1250,
    stamps: 1,
    membershipLevel: 'Platinum',
    totalSpent: 12500,
    lastVisit: '2026-05-06',
    favoriteProduct: 'Double Smash',
    createdAt: '2025-11-10',
  }
];

const DEMO_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    customerId: '1',
    amount: 350,
    pointsEarned: 35,
    stampsEarned: 1,
    type: 'purchase',
    description: 'Jum Special Menü',
    date: '2026-05-05T18:30:00Z',
  },
  {
    id: 't2',
    customerId: '2',
    amount: 195,
    pointsEarned: 19,
    stampsEarned: 1,
    type: 'purchase',
    description: 'Bacon Burger Menü',
    date: '2026-05-06T12:45:00Z',
  },
  {
    id: 't3',
    customerId: '3',
    amount: 480,
    pointsEarned: 48,
    stampsEarned: 1,
    type: 'purchase',
    description: 'Smash Party Mix',
    date: '2026-05-06T19:20:00Z',
  },
  {
    id: 't4',
    customerId: '1',
    amount: 500,
    pointsEarned: 50,
    stampsEarned: 0,
    type: 'reward_redemption',
    description: 'Ücretsiz Burger Kazanıldı',
    date: '2026-04-20T20:00:00Z',
  }
];

const DEMO_CAMPAIGNS: Campaign[] = [
  {
    id: 'c1',
    title: '🔥 Öğrenci Menüsü',
    description: 'Klasik Burger + Patates + İçecek sadece 149 TL!',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    isActive: true,
    type: 'special',
  },
  {
    id: 'c2',
    title: '🍔 Double Burger Günü',
    description: 'Her Salı Double Burger Menü alana 2. burger %50 indirimli.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    isActive: true,
    type: 'discount',
  },
  {
    id: 'c3',
    title: '🥤 Menü Alana İçecek Hediye',
    description: 'Tüm Gurme Burger menülerinde büyük boy içecek bizden!',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
    isActive: true,
    type: 'gift',
  }
];

const DEMO_REWARDS: Reward[] = [
  {
    id: 'r1',
    title: 'Ücretsiz Gurme Sos',
    description: 'Truffle Mayo veya Acılı BBQ.',
    pointsCost: 100,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'r2',
    title: 'Ücretsiz İçecek',
    description: 'İstediğiniz bir orta boy soft içecek.',
    pointsCost: 150,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'r3',
    title: 'Çıtır Patates',
    description: 'Baharatlı büyük boy patates kızartması.',
    pointsCost: 250,
    image: 'https://images.unsplash.com/photo-1630384066252-41113b53c760?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'r4',
    title: 'Ücretsiz Jum Burger',
    description: 'Seçeceğiniz herhangi bir klasik burger.',
    pointsCost: 500,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80',
  }
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      customers: DEMO_CUSTOMERS,
      transactions: DEMO_TRANSACTIONS,
      campaigns: DEMO_CAMPAIGNS,
      rewards: DEMO_REWARDS,
      currentUser: null,
      showRewardToast: false,

      setShowRewardToast: (show) => set({ showRewardToast: show }),
      setCustomers: (customers) => set({ customers }),

      addTransaction: (transaction) => {
        const id = Math.random().toString(36).substring(7);
        const newTransaction: Transaction = {
          ...transaction,
          id,
          date: new Date().toISOString(),
        };

        const customer = get().customers.find(c => c.id === transaction.customerId);
        if (customer) {
          const oldStamps = customer.stamps;
          const updatedPoints = customer.points + transaction.pointsEarned;
          const updatedStamps = (customer.stamps + transaction.stampsEarned) % 10;
          const updatedTotalSpent = customer.totalSpent + transaction.amount;
          
          if (oldStamps + transaction.stampsEarned >= 10) {
            set({ showRewardToast: true });
          }

          let membershipLevel = customer.membershipLevel;
          if (updatedTotalSpent > 10000) membershipLevel = 'Platinum';
          else if (updatedTotalSpent > 5000) membershipLevel = 'Gold';
          else if (updatedTotalSpent > 2000) membershipLevel = 'Silver';

          get().updateCustomer(customer.id, {
            points: updatedPoints,
            stamps: updatedStamps,
            totalSpent: updatedTotalSpent,
            membershipLevel,
            lastVisit: new Date().toISOString(),
          });
        }

        set((state) => ({
          transactions: [newTransaction, ...state.transactions],
        }));
      },

      updateCustomer: (id, updates) => set((state) => ({
        customers: state.customers.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        currentUser: state.currentUser?.id === id ? { ...state.currentUser, ...updates } : state.currentUser,
      })),

      setCurrentUser: (customer) => set({ currentUser: customer }),

      addCustomer: (data) => {
        const newCustomer: Customer = {
          ...data,
          id: Math.random().toString(36).substring(7),
          points: 0,
          stamps: 0,
          membershipLevel: 'Bronze',
          totalSpent: 0,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          customers: [...state.customers, newCustomer],
        }));
        return newCustomer;
      },

      resetToDemo: () => set({
        customers: DEMO_CUSTOMERS,
        transactions: DEMO_TRANSACTIONS,
        campaigns: DEMO_CAMPAIGNS,
        rewards: DEMO_REWARDS,
      }),
    }),
    {
      name: 'burger-club-production-v1',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
