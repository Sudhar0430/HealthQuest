const API_BASE_URL = 'http://localhost:5000/api';

// Team API functions
export const teamAPI = {
  // Create new team
  createTeam: async (teamData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/teams/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(teamData),
      });
      return await response.json();
    } catch (error) {
      console.error('Error creating team:', error);
      return { success: false, message: 'Failed to create team' };
    }
  },

  // Get all teams
  getAllTeams: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/teams`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching teams:', error);
      return { success: false, message: 'Failed to fetch teams' };
    }
  },

  // Get team by ID
  getTeamById: async (teamId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/teams/${teamId}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching team:', error);
      return { success: false, message: 'Failed to fetch team' };
    }
  }
};

// Moment API functions
export const momentAPI = {
  // Share new moment
  shareMoment: async (momentData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/moments/share`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(momentData),
      });
      return await response.json();
    } catch (error) {
      console.error('Error sharing moment:', error);
      return { success: false, message: 'Failed to share moment' };
    }
  },

  // Get all moments
  getAllMoments: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/moments`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching moments:', error);
      return { success: false, message: 'Failed to fetch moments' };
    }
  },

  // Like a moment
  likeMoment: async (momentId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/moments/${momentId}/like`, {
        method: 'PUT',
      });
      return await response.json();
    } catch (error) {
      console.error('Error liking moment:', error);
      return { success: false, message: 'Failed to like moment' };
    }
  }
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return await response.json();
  } catch (error) {
    console.error('Health check failed:', error);
    return { success: false, message: 'API server is not reachable' };
  }
};