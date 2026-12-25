import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CabinClass } from '../data/cabin';
import type { CityId } from '../data/cities';

export type AccountTab = 'login' | 'register' | 'tickets' | 'passengers' | 'profile' | 'staff';
export type TicketStatus = 'confirmed' | 'cancelled';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  tier: 'silver' | 'gold' | 'platinum';
  miles: number;
  joinedAt: string;
}

export interface PassengerEntry {
  id: string;
  fullName: string;
  docNumber: string;
  phone?: string;
}

export interface TicketRecord {
  pnr: string;
  ownerEmail: string;
  flightNo: string;
  from: CityId;
  to: CityId;
  date: string;
  returnDate?: string;
  tripType: 'oneWay' | 'roundTrip';
  dep: string;
  arr: string;
  durationMin: number;
  cabinClass: CabinClass;
  passengers: PassengerEntry[];
  seats: string[];
  extras: string[];
  totalToman: number;
  totalUsd: number;
  status: TicketStatus;
  createdAt: string;
  refundedToman?: number;
  refundedUsd?: number;
  contactEmail: string;
  contactPhone: string;
}

const DEMO_USER: UserProfile = {
  id: 'usr-demo',
  name: 'سارا احمدی',
  email: 'demo@velaryn.aero',
  phone: '+98 912 345 6789',
  password: '123456',
  tier: 'gold',
  miles: 12450,
  joinedAt: '2024-06-15',
};

const DEMO_TICKET: TicketRecord = {
  pnr: 'VL-DEMO01',
  ownerEmail: 'demo@velaryn.aero',
  flightNo: 'PA 214',
  from: 'THR',
  to: 'DXB',
  date: '2026-12-28',
  tripType: 'oneWay',
  dep: '12:15',
  arr: '14:25',
  durationMin: 130,
  cabinClass: 'business',
  passengers: [{ id: 'p-demo-1', fullName: 'Sara Ahmadi', docNumber: '0012345678', phone: '+98 912 345 6789' }],
  seats: ['2A'],
  extras: ['fastTrack', 'homeCheckin'],
  totalToman: 24800000,
  totalUsd: 385,
  status: 'confirmed',
  createdAt: '2026-12-20T10:30:00.000Z',
  contactEmail: 'demo@velaryn.aero',
  contactPhone: '+98 912 345 6789',
};

interface AccountState {
  users: UserProfile[];
  currentUserEmail: string | null;
  tickets: TicketRecord[];
  savedPassengers: PassengerEntry[];
  modalOpen: boolean;
  modalTab: AccountTab;
  activeETicketPnr: string | null;

  openModal: (tab?: AccountTab) => void;
  closeModal: () => void;
  setModalTab: (tab: AccountTab) => void;
  openETicket: (pnr: string | null) => void;

  login: (email: string, password: string) => { ok: boolean; error?: 'notFound' | 'wrongPass' };
  loginDemo: () => void;
  register: (name: string, email: string, phone: string, password: string) => { ok: boolean; error?: 'exists' };
  logout: () => void;

  addTicket: (ticket: Omit<TicketRecord, 'pnr' | 'createdAt' | 'status'>) => TicketRecord;
  cancelTicket: (pnr: string) => TicketRecord | null;
  findTicket: (pnr: string) => TicketRecord | undefined;

  addSavedPassenger: (p: Omit<PassengerEntry, 'id'>) => void;
  removeSavedPassenger: (id: string) => void;
}

export function generatePnr(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `VL-${code}`;
}

export const useAccountStore = create<AccountState>()(
  persist(
    (set, get) => ({
      users: [DEMO_USER],
      currentUserEmail: null,
      tickets: [DEMO_TICKET],
      savedPassengers: [
        { id: 'sp-1', fullName: 'Sara Ahmadi', docNumber: '0012345678', phone: '+98 912 345 6789' },
        { id: 'sp-2', fullName: 'Ali Karimi', docNumber: '0098765432', phone: '+98 912 000 1122' },
      ],
      modalOpen: false,
      modalTab: 'login',
      activeETicketPnr: null,

      openModal: (tab) => {
        const loggedIn = !!get().currentUserEmail;
        set({
          modalOpen: true,
          modalTab: tab ?? (loggedIn ? 'tickets' : 'login'),
        });
      },
      closeModal: () => set({ modalOpen: false }),
      setModalTab: (modalTab) => set({ modalTab }),
      openETicket: (activeETicketPnr) => set({ activeETicketPnr }),

      login: (email, password) => {
        const norm = email.trim().toLowerCase();
        const user = get().users.find((u) => u.email.toLowerCase() === norm);
        if (!user) return { ok: false, error: 'notFound' };
        if (user.password !== password) return { ok: false, error: 'wrongPass' };
        set({ currentUserEmail: user.email, modalTab: 'tickets' });
        return { ok: true };
      },

      loginDemo: () => {
        set({ currentUserEmail: DEMO_USER.email, modalTab: 'tickets' });
      },

      register: (name, email, phone, password) => {
        const norm = email.trim().toLowerCase();
        if (get().users.some((u) => u.email.toLowerCase() === norm)) {
          return { ok: false, error: 'exists' };
        }
        const user: UserProfile = {
          id: `usr-${Date.now()}`,
          name: name.trim(),
          email: norm,
          phone: phone.trim(),
          password,
          tier: 'silver',
          miles: 500, // welcome bonus
          joinedAt: new Date().toISOString().slice(0, 10),
        };
        set((s) => ({
          users: [...s.users, user],
          currentUserEmail: user.email,
          modalTab: 'tickets',
        }));
        return { ok: true };
      },

      logout: () => set({ currentUserEmail: null, modalTab: 'login' }),

      addTicket: (payload) => {
        const record: TicketRecord = {
          ...payload,
          pnr: generatePnr(),
          status: 'confirmed',
          createdAt: new Date().toISOString(),
        };
        const milesEarned = Math.round(payload.totalUsd * 4);
        set((s) => ({
          tickets: [record, ...s.tickets],
          users: s.users.map((u) =>
            u.email.toLowerCase() === (s.currentUserEmail || '').toLowerCase()
              ? {
                  ...u,
                  miles: u.miles + milesEarned,
                  tier: u.miles + milesEarned >= 25000 ? 'platinum' : u.miles + milesEarned >= 10000 ? 'gold' : 'silver',
                }
              : u,
          ),
        }));
        return record;
      },

      cancelTicket: (pnr) => {
        const norm = pnr.trim().toUpperCase();
        const target = get().tickets.find((t) => t.pnr.toUpperCase() === norm);
        if (!target || target.status === 'cancelled') return null;
        const refundedToman = Math.round(target.totalToman * 0.9);
        const refundedUsd = Math.round(target.totalUsd * 0.9);
        const updated: TicketRecord = {
          ...target,
          status: 'cancelled',
          refundedToman,
          refundedUsd,
        };
        set((s) => ({
          tickets: s.tickets.map((t) => (t.pnr.toUpperCase() === norm ? updated : t)),
        }));
        return updated;
      },

      findTicket: (pnr) => {
        const norm = pnr.trim().toUpperCase();
        return get().tickets.find((t) => t.pnr.toUpperCase() === norm);
      },

      addSavedPassenger: (p) => {
        set((s) => ({
          savedPassengers: [...s.savedPassengers, { ...p, id: `sp-${Date.now()}` }],
        }));
      },

      removeSavedPassenger: (id) => {
        set((s) => ({
          savedPassengers: s.savedPassengers.filter((p) => p.id !== id),
        }));
      },
    }),
    {
      name: 'velaryn-account-v1',
      partialize: (state) => ({
        users: state.users,
        currentUserEmail: state.currentUserEmail,
        tickets: state.tickets,
        savedPassengers: state.savedPassengers,
      }),
    },
  ),
);
