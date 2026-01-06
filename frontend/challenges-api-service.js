const API_BASE_URL = 'http://localhost:5000/api';

class ChallengesApiService {
  // Get all challenges
  async getAllChallenges() {
    try {
      const response = await fetch(`${API_BASE_URL}/challenges`);
      if (!response.ok) {
        throw new Error('Failed to fetch challenges');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching challenges:', error);
      throw error;
    }
  }

  // Get challenge by ID
  async getChallengeById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/challenges/${id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch challenge');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching challenge:', error);
      throw error;
    }
  }

  // Create new challenge
  async createChallenge(challengeData) {
    try {
      // Calculate end date based on start date and duration
      const startDate = new Date(challengeData.startDate);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + challengeData.duration);

      const challengePayload = {
        ...challengeData,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        currentDay: challengeData.status === 'active' ? 1 : 0
      };

      const response = await fetch(`${API_BASE_URL}/challenges`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(challengePayload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create challenge');
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating challenge:', error);
      throw error;
    }
  }

  // Update challenge
  async updateChallenge(id, challengeData) {
    try {
      const response = await fetch(`${API_BASE_URL}/challenges/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(challengeData),
      });

      if (!response.ok) {
        throw new Error('Failed to update challenge');
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating challenge:', error);
      throw error;
    }
  }

  // Delete challenge
  async deleteChallenge(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/challenges/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete challenge');
      }

      return await response.json();
    } catch (error) {
      console.error('Error deleting challenge:', error);
      throw error;
    }
  }

  // Get challenges by status
  async getChallengesByStatus(status) {
    try {
      const response = await fetch(`${API_BASE_URL}/challenges/status/${status}`);
      if (!response.ok) {
        throw new Error('Failed to fetch challenges by status');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching challenges by status:', error);
      throw error;
    }
  }

  // Get challenges by category
  async getChallengesByCategory(category) {
    try {
      const response = await fetch(`${API_BASE_URL}/challenges/category/${category}`);
      if (!response.ok) {
        throw new Error('Failed to fetch challenges by category');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching challenges by category:', error);
      throw error;
    }
  }

  // Update challenge progress
  async updateChallengeProgress(id, currentDay) {
    try {
      const challenge = await this.getChallengeById(id);
      
      let status = challenge.status;
      if (currentDay >= challenge.duration) {
        status = 'completed';
      }

      const updatedChallenge = {
        ...challenge,
        currentDay,
        status,
        completionDate: status === 'completed' ? new Date().toISOString() : challenge.completionDate
      };

      return await this.updateChallenge(id, updatedChallenge);
    } catch (error) {
      console.error('Error updating challenge progress:', error);
      throw error;
    }
  }
}

// Create and export singleton instance
const challengesApiService = new ChallengesApiService();
export default challengesApiService;