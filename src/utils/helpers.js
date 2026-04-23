// Utility helpers for ReliefAI

// Format ISO date string to readable format
export const formatDate = (isoString) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Format relative time (e.g., "2 hours ago")
export const timeAgo = (isoString) => {
  if (!isoString) return '';
  const now = new Date();
  const past = new Date(isoString);
  const diffMs = now - past;
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
};

// Get status label and color
export const getStatusMeta = (status) => {
  const map = {
    pending: { label: 'Pending', color: '#F57C00', bg: '#FFF3E0', icon: 'time-outline' },
    assigned: { label: 'Assigned', color: '#1565C0', bg: '#E3F2FD', icon: 'person-outline' },
    approaching: { label: 'Approaching', color: '#7B1FA2', bg: '#F3E5F5', icon: 'navigate-outline' },
    resolved: { label: 'Resolved', color: '#2E7D32', bg: '#E8F5E9', icon: 'checkmark-circle-outline' },
  };
  return map[status] || { label: status, color: '#757575', bg: '#F5F5F5', icon: 'help-outline' };
};

// Get disaster type icon
export const getDisasterIcon = (type) => {
  const map = {
    Flood: '🌊',
    Earthquake: '🏚️',
    Fire: '🔥',
    'Medical Emergency': '🏥',
    Landslide: '⛰️',
    Cyclone: '🌀',
    Other: '🆘',
  };
  return map[type] || '🆘';
};

// Get priority color
export const getPriorityColor = (priority) => {
  const map = {
    critical: '#D32F2F',
    high: '#F57C00',
    medium: '#FBC02D',
    low: '#388E3C',
  };
  return map[priority] || '#757575';
};

// Validate phone number (basic)
export const isValidPhone = (phone) => /^\+?[\d\s\-]{10,15}$/.test(phone);

// Validate email
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
