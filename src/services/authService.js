// ─────────────────────────────────────────────
// Auth Service — India Edition
// Replace with Firebase/JWT when backend is ready
// ─────────────────────────────────────────────
import { mockUsers } from '../data/mockData';

const delay = (ms = 700) => new Promise(res => setTimeout(res, ms));

export const authService = {
  async login(email, password) {
    await delay();
    const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) throw new Error('No account found with this email.');
    return user;
  },

  async signup({ name, email, phone, password, role }) {
    await delay(900);
    return {
      id: `u${Date.now()}`,
      name,
      email,
      phone,
      role,
      avatar: null,
      location: 'India',
    };
  },

  async logout() {
    await delay(200);
    return true;
  },
};
