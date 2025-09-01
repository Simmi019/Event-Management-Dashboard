// Frontend API configuration
const API_BASE_URL = 'http://localhost:5000/api';

// API service example
class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('token');
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` })
      },
      ...options
    };

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  }

  // Auth methods
  async login(credentials) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    
    this.token = data.data.token;
    localStorage.setItem('token', this.token);
    return data;
  }

  async register(userData) {
    const data = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
    
    this.token = data.data.token;
    localStorage.setItem('token', this.token);
    return data;
  }

  async logout() {
    this.token = null;
    localStorage.removeItem('token');
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  // Event methods
  async getEvents(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/events?${queryString}`);
  }

  async getEventById(id) {
    return this.request(`/events/${id}`);
  }

  async createEvent(eventData) {
    return this.request('/events', {
      method: 'POST',
      body: JSON.stringify(eventData)
    });
  }

  async registerForEvent(eventId) {
    return this.request(`/events/${eventId}/register`, {
      method: 'POST'
    });
  }

  // Chat methods
  async askAI(message) {
    return this.request('/chat/ask', {
      method: 'POST',
      body: JSON.stringify({ message })
    });
  }

  async getEventSuggestions(preferences) {
    return this.request('/chat/suggestions', {
      method: 'POST',
      body: JSON.stringify(preferences)
    });
  }

  // Utility method to update token
  setToken(token) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.token;
  }
}

export default new ApiService();