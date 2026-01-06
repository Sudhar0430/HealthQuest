const WELLNESS_API_BASE_URL = 'http://localhost:5000/api/wellness';

class WellnessApiService {
    // ===== ACTIVITIES =====
    async getAllActivities() {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/activities`);
            if (!response.ok) throw new Error('Failed to fetch activities');
            return await response.json();
        } catch (error) {
            console.error('Error fetching activities:', error);
            return [];
        }
    }

    async createActivity(activityData) {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/activities`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(activityData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to create activity');
            }

            return await response.json();
        } catch (error) {
            console.error('Error creating activity:', error);
            throw error;
        }
    }

    async getActivitiesByType(type) {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/activities/type/${type}`);
            if (!response.ok) throw new Error('Failed to fetch activities by type');
            return await response.json();
        } catch (error) {
            console.error('Error fetching activities by type:', error);
            return [];
        }
    }

    // ===== HABITS =====
    async getAllHabits() {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/habits`);
            if (!response.ok) throw new Error('Failed to fetch habits');
            return await response.json();
        } catch (error) {
            console.error('Error fetching habits:', error);
            return [];
        }
    }

    async createHabit(habitData) {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/habits`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(habitData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to create habit');
            }

            return await response.json();
        } catch (error) {
            console.error('Error creating habit:', error);
            throw error;
        }
    }

    async updateHabit(id, habitData) {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/habits/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(habitData)
            });

            if (!response.ok) throw new Error('Failed to update habit');
            return await response.json();
        } catch (error) {
            console.error('Error updating habit:', error);
            throw error;
        }
    }

    async deleteHabit(id) {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/habits/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) throw new Error('Failed to delete habit');
            return await response.json();
        } catch (error) {
            console.error('Error deleting habit:', error);
            throw error;
        }
    }

    // ===== REMINDERS =====
    async getAllReminders() {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/reminders`);
            if (!response.ok) throw new Error('Failed to fetch reminders');
            return await response.json();
        } catch (error) {
            console.error('Error fetching reminders:', error);
            return [];
        }
    }

    async createReminder(reminderData) {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/reminders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(reminderData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to create reminder');
            }

            return await response.json();
        } catch (error) {
            console.error('Error creating reminder:', error);
            throw error;
        }
    }

    async toggleReminder(id) {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/reminders/${id}/toggle`, {
                method: 'PUT'
            });

            if (!response.ok) throw new Error('Failed to toggle reminder');
            return await response.json();
        } catch (error) {
            console.error('Error toggling reminder:', error);
            throw error;
        }
    }

    async deleteReminder(id) {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/reminders/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) throw new Error('Failed to delete reminder');
            return await response.json();
        } catch (error) {
            console.error('Error deleting reminder:', error);
            throw error;
        }
    }

    // ===== WELLNESS STATS =====
    async getWellnessStats() {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/stats`);
            if (!response.ok) throw new Error('Failed to fetch wellness stats');
            return await response.json();
        } catch (error) {
            console.error('Error fetching wellness stats:', error);
            return null;
        }
    }

    async updateWellnessStats(statsData) {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/stats`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(statsData)
            });

            if (!response.ok) throw new Error('Failed to update wellness stats');
            return await response.json();
        } catch (error) {
            console.error('Error updating wellness stats:', error);
            throw error;
        }
    }

    // Health check
    async healthCheck() {
        try {
            const response = await fetch(`${WELLNESS_API_BASE_URL}/health`);
            return response.ok;
        } catch (error) {
            console.error('Wellness API health check failed:', error);
            return false;
        }
    }
}

// Create singleton instance
const wellnessApiService = new WellnessApiService();
export default wellnessApiService;