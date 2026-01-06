// auth-check.js
import { auth, onAuthStateChanged, signOut } from "./firebase-config.js";

// Check authentication state
onAuthStateChanged(auth, (user) => {
    if (!user) {
        // User is not logged in, redirect to login page
        console.log('User not logged in, redirecting to login...');
        window.location.href = 'login.html';
    } else {
        // User is logged in, update UI
        console.log('User is logged in:', user.email);
        updateNavigationForLoggedInUser(user);
    }
});

function updateNavigationForLoggedInUser(user) {
    const authButtons = document.getElementById('authButtons');
    if (authButtons) {
        authButtons.innerHTML = `
            <div class="dropdown">
                <button class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-300 dropdown-toggle d-flex align-items-center" type="button" data-bs-toggle="dropdown">
                    <img src="https://i.pravatar.cc/150?img=12" class="rounded-circle me-2" width="20" height="20" alt="Profile">
                    ${user.displayName || 'User'}
                </button>
                <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="dashboard.html"><i data-feather="user" class="me-2"></i>Dashboard</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item text-danger" href="#" onclick="logout()"><i data-feather="log-out" class="me-2"></i>Sign Out</a></li>
                </ul>
            </div>
        `;
        // Re-initialize feather icons
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
    }
}

// Logout function
window.logout = async function() {
    try {
        await signOut(auth);
        window.location.href = 'login.html';
    } catch (error) {
        console.error('Logout error:', error);
    }
};