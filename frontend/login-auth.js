// login-auth.js
import { 
    auth, 
    db,
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    sendPasswordResetEmail,
    GoogleAuthProvider,
    signInWithPopup
} from "./firebase-config.js";
import { 
    doc, 
    setDoc, 
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// DOM Elements
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const forgotPasswordForm = document.getElementById('forgotPasswordForm');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const resetBtn = document.getElementById('resetBtn');
const googleLoginBtn = document.getElementById('googleLoginBtn');

// Google Auth Provider
const googleProvider = new GoogleAuthProvider();

// Initial user data structure
const initialUserData = {
    points: 1250,
    dayStreak: 28,
    badgesEarned: 14,
    weeklyProgress: 75,
    leaderboardRank: 5,
    goals: [
        { id: 1, type: 'steps', current: 8890, target: 10000, unit: 'steps' },
        { id: 2, type: 'workouts', current: 3, target: 5, unit: 'workouts' },
        { id: 3, type: 'water', current: 5, target: 8, unit: 'glasses' },
        { id: 4, type: 'meditation', current: 15, target: 30, unit: 'mins' }
    ],
    challenges: [
        { id: 1, name: '30-Day Fitness Challenge', progress: 'Day 15/30', description: 'Complete 50 pushups today', active: true, goalId: 1 },
        { id: 2, name: 'Hydration Hero', progress: 'Week 2/4', description: 'Drink 8 glasses daily', active: true, goalId: 3 },
        { id: 3, name: 'Mindful Mornings', progress: 'Day 7/21', description: 'Meditate for 15 mins', active: true, goalId: 4 }
    ],
    badges: [
        { id: 1, name: 'Energizer', icon: 'zap', color: 'warning', date: '3 days ago', description: 'Completed 10,000 steps for 7 consecutive days' },
        { id: 2, name: 'Hydration Hero', icon: 'droplet', color: 'success', date: '1 week ago', description: 'Met daily water goal for 14 days' },
        { id: 3, name: 'Sleep Master', icon: 'moon', color: 'info', date: '2 weeks ago', description: 'Achieved 8 hours of sleep for 5 consecutive nights' }
    ],
    activityData: {
        week: {
            steps: [8000, 9200, 10500, 7800, 12000, 6500, 9500],
            workouts: [1, 1, 0, 1, 2, 0, 1],
            meditation: [15, 20, 10, 25, 15, 5, 30],
            water: [6, 7, 8, 5, 8, 6, 7],
            sleep: [7, 6.5, 8, 7.5, 6, 8.5, 7]
        }
    },
    createdAt: new Date().toISOString()
};

// Check if user is already logged in
onAuthStateChanged(auth, async (user) => {
    if (user) {
        console.log('User already logged in, redirecting...');
        window.location.href = 'index.html';
    }
});

// Google Login Function
if (googleLoginBtn) {
    googleLoginBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        console.log('Google login button clicked');
        
        try {
            // Show loading state
            googleLoginBtn.disabled = true;
            googleLoginBtn.innerHTML = 'Connecting to Google...';
            
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;
            
            console.log('Google login successful:', user.email);
            
            // Check if user exists in Firestore, if not create document
            await createUserDocumentIfNotExists(user);
            
            // Redirect to index page
            window.location.href = 'index.html';
            
        } catch (error) {
            console.error('Google login error:', error);
            const loginError = document.getElementById('loginError');
            if (loginError) {
                loginError.textContent = getAuthErrorMessage(error.code);
                loginError.classList.remove('d-none');
            }
            
            // Show alert for popup blocked
            if (error.code === 'auth/popup-blocked') {
                alert('Popup was blocked by your browser. Please allow popups for this site and try again.');
            }
        } finally {
            // Reset button state
            if (googleLoginBtn) {
                googleLoginBtn.disabled = false;
                googleLoginBtn.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" class="me-2">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                `;
            }
        }
    });
}

// Login Function
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const loginError = document.getElementById('loginError');
        
        // Show loading state
        if (loginBtn) {
            loginBtn.disabled = true;
            loginBtn.querySelector('.spinner-border').classList.remove('d-none');
            loginBtn.innerHTML = 'Signing In...';
        }
        
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            
            // Load user data and redirect
            await loadUserData(user.uid);
            
            console.log('User signed in:', user.email);
            
            // Redirect to index page
            window.location.href = 'index.html';
            
        } catch (error) {
            console.error('Login error:', error);
            if (loginError) {
                loginError.textContent = getAuthErrorMessage(error.code);
                loginError.classList.remove('d-none');
            }
        } finally {
            // Reset button state
            if (loginBtn) {
                loginBtn.disabled = false;
                loginBtn.querySelector('.spinner-border').classList.add('d-none');
                loginBtn.innerHTML = 'Sign In';
            }
        }
    });
}

// Register Function
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const registerError = document.getElementById('registerError');
        
        // Validate passwords match
        if (password !== confirmPassword) {
            if (registerError) {
                registerError.textContent = 'Passwords do not match.';
                registerError.classList.remove('d-none');
            }
            return;
        }
        
        // Show loading state
        if (registerBtn) {
            registerBtn.disabled = true;
            registerBtn.querySelector('.spinner-border').classList.remove('d-none');
            registerBtn.innerHTML = 'Creating Account...';
        }
        
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            
            // Update user profile
            await updateProfile(user, {
                displayName: `${firstName} ${lastName}`
            });
            
            // Create user document in Firestore
            await setDoc(doc(db, 'users', user.uid), {
                ...initialUserData,
                firstName,
                lastName,
                email,
                displayName: `${firstName} ${lastName}`,
                lastLogin: new Date().toISOString()
            });
            
            // Close modal and reset form
            const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
            if (modal) {
                modal.hide();
            }
            if (registerForm) {
                registerForm.reset();
            }
            
            console.log('User registered:', user.email);
            
            // Redirect to index page
            window.location.href = 'index.html';
            
        } catch (error) {
            console.error('Registration error:', error);
            if (registerError) {
                registerError.textContent = getAuthErrorMessage(error.code);
                registerError.classList.remove('d-none');
            }
        } finally {
            // Reset button state
            if (registerBtn) {
                registerBtn.disabled = false;
                registerBtn.querySelector('.spinner-border').classList.add('d-none');
                registerBtn.innerHTML = 'Create Account';
            }
        }
    });
}

// Forgot Password Function
if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('resetEmail').value;
        const resetInfo = document.getElementById('resetInfo');
        const resetError = document.getElementById('resetError');
        
        // Show loading state
        if (resetBtn) {
            resetBtn.disabled = true;
            resetBtn.querySelector('.spinner-border').classList.remove('d-none');
            resetBtn.innerHTML = 'Sending...';
        }
        
        try {
            await sendPasswordResetEmail(auth, email);
            
            if (resetInfo) {
                resetInfo.textContent = 'Password reset email sent! Check your inbox.';
                resetInfo.classList.remove('d-none');
                if (resetError) resetError.classList.add('d-none');
            }
            
            // Close modal after 2 seconds
            setTimeout(() => {
                const modal = bootstrap.Modal.getInstance(document.getElementById('forgotPasswordModal'));
                if (modal) {
                    modal.hide();
                }
                if (forgotPasswordForm) {
                    forgotPasswordForm.reset();
                }
            }, 2000);
            
        } catch (error) {
            console.error('Password reset error:', error);
            if (resetError) {
                resetError.textContent = getAuthErrorMessage(error.code);
                resetError.classList.remove('d-none');
                if (resetInfo) resetInfo.classList.add('d-none');
            }
        } finally {
            // Reset button state
            if (resetBtn) {
                resetBtn.disabled = false;
                resetBtn.querySelector('.spinner-border').classList.add('d-none');
                resetBtn.innerHTML = 'Send Reset Link';
            }
        }
    });
}

// Create user document if not exists (for Google login)
async function createUserDocumentIfNotExists(user) {
    try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (!userDoc.exists()) {
            // Create new user document
            await setDoc(doc(db, 'users', user.uid), {
                ...initialUserData,
                firstName: user.displayName?.split(' ')[0] || 'User',
                lastName: user.displayName?.split(' ')[1] || '',
                email: user.email,
                displayName: user.displayName,
                lastLogin: new Date().toISOString(),
                createdAt: new Date().toISOString()
            });
            console.log('New user document created for Google user');
        } else {
            // Update last login for existing user
            await updateDoc(doc(db, 'users', user.uid), {
                lastLogin: new Date().toISOString()
            });
        }
    } catch (error) {
        console.error('Error creating user document:', error);
    }
}

// Load User Data from Firestore
async function loadUserData(userId) {
    try {
        const userDoc = await getDoc(doc(db, 'users', userId));
        if (userDoc.exists()) {
            const userData = userDoc.data();
            window.userData = userData;
            
            // Update last login
            await updateDoc(doc(db, 'users', userId), {
                lastLogin: new Date().toISOString()
            });
        }
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

// Helper function to get user-friendly error messages
function getAuthErrorMessage(errorCode) {
    const errorMessages = {
        'auth/invalid-email': 'Invalid email address.',
        'auth/user-disabled': 'This account has been disabled.',
        'auth/user-not-found': 'No account found with this email.',
        'auth/wrong-password': 'Incorrect password.',
        'auth/email-already-in-use': 'An account with this email already exists.',
        'auth/weak-password': 'Password should be at least 6 characters.',
        'auth/network-request-failed': 'Network error. Please check your connection.',
        'auth/too-many-requests': 'Too many attempts. Please try again later.',
        'auth/popup-closed-by-user': 'Google login was cancelled.',
        'auth/popup-blocked': 'Popup was blocked. Please allow popups for this site.',
        'auth/operation-not-allowed': 'Google login is not enabled. Please contact support.',
        'auth/invalid-credential': 'Invalid login credentials. Please check your email and password.'
    };
    
    return errorMessages[errorCode] || 'An error occurred. Please try again.';
}

// Reset modals when closed
const registerModal = document.getElementById('registerModal');
if (registerModal) {
    registerModal.addEventListener('hidden.bs.modal', function () {
        if (registerForm) {
            registerForm.reset();
        }
        const registerError = document.getElementById('registerError');
        if (registerError) {
            registerError.classList.add('d-none');
        }
    });
}

const forgotPasswordModal = document.getElementById('forgotPasswordModal');
if (forgotPasswordModal) {
    forgotPasswordModal.addEventListener('hidden.bs.modal', function () {
        if (forgotPasswordForm) {
            forgotPasswordForm.reset();
        }
        const resetInfo = document.getElementById('resetInfo');
        const resetError = document.getElementById('resetError');
        if (resetInfo) resetInfo.classList.add('d-none');
        if (resetError) resetError.classList.add('d-none');
    });
}