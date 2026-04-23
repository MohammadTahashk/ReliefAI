// ─────────────────────────────────────────────
// Incident Service - Mock implementation
// Replace API_BASE_URL and fetch calls with real backend when ready
// ─────────────────────────────────────────────
import { mockIncidents, mockAnalytics } from '../data/mockData';

// Simulates async API delay
const delay = (ms = 600) => new Promise((res) => setTimeout(res, ms));

let incidents = [...mockIncidents]; // local mutable copy

export const incidentService = {
  // Fetch all incidents (admin view)
  async getAllIncidents(filter = 'all') {
    await delay();
    if (filter === 'all') return incidents;
    return incidents.filter((i) => i.status === filter);
  },

  // Fetch incidents assigned to a specific team
  async getVolunteerIncidents(teamName) {
    await delay();
    return incidents.filter((i) => i.assignedTeam === teamName);
  },

  // Fetch single incident by ID
  async getIncidentById(id) {
    await delay(300);
    return incidents.find((i) => i.id === id) || null;
  },

  // Create a new SOS incident
  async createSOS({ victimName, phone, disasterType, location, latitude, longitude, note }) {
    await delay(800);
    const newIncident = {
      id: `inc${Date.now()}`,
      victimName,
      phone,
      disasterType,
      location,
      latitude,
      longitude,
      note,
      status: 'pending',
      assignedTeam: null,
      etaMin: null,
      etaMax: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      priority: 'critical',
    };
    incidents = [newIncident, ...incidents];
    return newIncident;
  },

  // Update incident status (volunteer action)
  async updateStatus(id, status) {
    await delay(400);
    incidents = incidents.map((i) =>
      i.id === id ? { ...i, status, updatedAt: new Date().toISOString() } : i
    );
    return incidents.find((i) => i.id === id);
  },

  // Assign a team to an incident (admin action)
  async assignTeam(id, teamName, etaMin, etaMax) {
    await delay(500);
    incidents = incidents.map((i) =>
      i.id === id
        ? { ...i, assignedTeam: teamName, status: 'assigned', etaMin, etaMax, updatedAt: new Date().toISOString() }
        : i
    );
    return incidents.find((i) => i.id === id);
  },

  // Get analytics summary
  async getAnalytics() {
    await delay(400);
    return {
      ...mockAnalytics,
      pending: incidents.filter((i) => i.status === 'pending').length,
      assigned: incidents.filter((i) => i.status === 'assigned').length,
      approaching: incidents.filter((i) => i.status === 'approaching').length,
      resolved: incidents.filter((i) => i.status === 'resolved').length,
      totalIncidents: incidents.length,
    };
  },
};
