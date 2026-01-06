// API Service for HealthQuest Odyssey
const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
    async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`API request failed for ${endpoint}:`, error);
            throw error;
        }
    }

    // Goals endpoints
    async getGoals() {
        return await this.request('/goals');
    }

    async createGoal(goalData) {
        return await this.request('/goals', {
            method: 'POST',
            body: JSON.stringify(goalData)
        });
    }

    async updateGoal(goalId, currentValue) {
        return await this.request(`/goals/${goalId}`, {
            method: 'PUT',
            body: JSON.stringify({ current: currentValue })
        });
    }

    async deleteGoal(goalId) {
        return await this.request(`/goals/${goalId}`, {
            method: 'DELETE'
        });
    }

    // User endpoints - FIXED: using '/user' not '/users'
    async getUser() {
        return await this.request('/user');
    }

    async createOrUpdateUser(userData) {
        return await this.request('/user', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    }

    async updateUser(userData) {
        return await this.request('/user', {
            method: 'PUT',
            body: JSON.stringify(userData)
        });
    }

    // Health check
    async healthCheck() {
        return await this.request('/health');
    }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;