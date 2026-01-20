const API_URL = import.meta.env.VITE_API_URL || 'https://crisp-tld0.onrender.com';

class ApiClient {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('accessToken');

    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers
      }
    };

    const response = await fetch(`${API_URL}${endpoint}`, config);

    if (response.status === 401) {
      localStorage.removeItem('accessToken');
      window.location.href = '/login';
      throw new Error('Unauthorized');
    }

    return response;
  }

  async get(endpoint) {
    const response = await this.request(endpoint);
    return response.json();
  }

  async post(endpoint, data) {
    const response = await this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async put(endpoint, data) {
    const response = await this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async delete(endpoint) {
    const response = await this.request(endpoint, {
      method: 'DELETE'
    });
    return response.json();
  }

  // ====================
  // CHAT THREADS
  // ====================

  async getChatThreads() {
    return this.get('/api/chat/threads');
  }

  async createChatThread(title = 'New Chat') {
    return this.post('/api/chat/threads', { title });
  }

  async getThreadMessages(threadId, limit = 100) {
    return this.get(`/api/chat/threads/${threadId}/messages?limit=${limit}`);
  }

  async updateThreadTitle(threadId, title) {
    return this.put(`/api/chat/threads/${threadId}`, { title });
  }

  async deleteThread(threadId) {
    return this.delete(`/api/chat/threads/${threadId}`);
  }

  async searchThreads(query) {
    return this.get(`/api/chat/threads/search?query=${encodeURIComponent(query)}`);
  }

  // ====================
  // CHAT WITH IMAGE
  // ====================

  async sendChatMessage(message, mode = 'unified', threadId = null) {
    return this.post('/api/chat', { message, mode, threadId });
  }

  async sendChatWithImage(formData) {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${API_URL}/api/chat`, {
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` })
        // Don't set Content-Type - let browser set it for FormData
      },
      body: formData
    });

    if (response.status === 401) {
      localStorage.removeItem('accessToken');
      window.location.href = '/login';
      throw new Error('Unauthorized');
    }

    return response.json();
  }

  async getChatHistory(limit = 50, threadId = null) {
    const params = new URLSearchParams({ limit: limit.toString() });
    if (threadId) params.append('threadId', threadId);
    return this.get(`/api/chat/history?${params.toString()}`);
  }

  // ====================
  // MANUAL ENTRY
  // ====================

  async addManualEntry({ calories, protein, carbs, fat, foodName, quantity }) {
    return this.post('/api/logs/manual', {
      calories,
      protein,
      carbs,
      fat,
      foodName,
      quantity
    });
  }

  // ====================
  // TDEE CALCULATOR
  // ====================

  async calculateTDEE({ weight, height, age, gender, activityLevel, goal }) {
    return this.post('/api/profile/calculate-tdee', {
      weight,
      height,
      age,
      gender,
      activityLevel,
      goal
    });
  }

  // ====================
  // HISTORY
  // ====================

  async getWeeklyHistory() {
    return this.get('/api/analytics/history/weekly');
  }

  async getMonthlyHistory() {
    return this.get('/api/analytics/history/monthly');
  }

  // ====================
  // ACCOUNT
  // ====================

  async deleteAccount() {
    return this.delete('/api/auth/account');
  }

  // ====================
  // PROFILE
  // ====================

  async updateProfile(data) {
    return this.put('/api/profile', data);
  }

  async updateGoals(goals) {
    return this.put('/api/profile/goals', goals);
  }
}

export default new ApiClient();
