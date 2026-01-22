// auth.js - Authentication and User Management for HMV Test Series

// ===== USER DATABASE FUNCTIONS =====

/**
 * Load users from JSON file
 */
function loadUsers() {
    try {
        // Try to get from localStorage
        const storedUsers = localStorage.getItem('hmv_users');
        if (storedUsers) {
            const parsed = JSON.parse(storedUsers);
            console.log('Loaded users from localStorage:', Object.keys(parsed.users || parsed));
            return parsed;
        }
        
        // If not in localStorage, create initial data with demo user
        const initialUsers = {
            users: {
                demostudent: {
                    name: "Demo",
                    surname: "Student",
                    displayName: "Demo Student",
                    password: "Demo123!",
                    phone: "+27123456789",
                    created: new Date().toISOString(),
                    progress: {
                        test1: { completed: false, score: 0, date: null, time_taken: 0, answers: {} },
                        test2: { completed: false, score: 0, date: null, time_taken: 0, answers: {} },
                        test3: { completed: false, score: 0, date: null, time_taken: 0, answers: {} }
                    },
                    last_login: null
                }
            }
        };
        
        console.log('Created initial users with demo account');
        localStorage.setItem('hmv_users', JSON.stringify(initialUsers));
        return initialUsers;
    } catch (error) {
        console.error('Error loading users:', error);
        return { users: {} };
    }
}

/**
 * Save users to storage
 */
function saveUsers(usersData) {
    try {
        localStorage.setItem('hmv_users', JSON.stringify(usersData));
        console.log('Users saved to localStorage');
        return true;
    } catch (error) {
        console.error('Error saving users:', error);
        return false;
    }
}

/**
 * Normalize username (remove spaces, convert to lowercase)
 */
function normalizeUsername(username) {
    if (!username) return '';
    return username.toLowerCase().replace(/\s+/g, '');
}

/**
 * Get user by normalized username
 */
function getUserByUsername(username) {
    if (!username) return null;
    
    const normalizedUsername = normalizeUsername(username);
    const usersData = loadUsers();
    
    // Check if user exists
    if (usersData.users && usersData.users[normalizedUsername]) {
        return usersData.users[normalizedUsername];
    }
    
    // Also check direct structure (for backward compatibility)
    if (usersData[normalizedUsername]) {
        return usersData[normalizedUsername];
    }
    
    return null;
}

/**
 * Check if username already exists
 */
function usernameExists(username) {
    if (!username) return false;
    
    const normalizedUsername = normalizeUsername(username);
    const usersData = loadUsers();
    
    // Check both structures
    if (usersData.users) {
        return usersData.users.hasOwnProperty(normalizedUsername);
    }
    return usersData.hasOwnProperty(normalizedUsername);
}

// ===== PASSWORD VALIDATION =====

/**
 * Validate password against requirements
 */
function validatePassword(password) {
    const errors = [];
    
    // Minimum length: 8 characters
    if (password.length < 8) {
        errors.push("Password must be at least 8 characters long");
    }
    
    // At least one uppercase letter
    if (!/[A-Z]/.test(password)) {
        errors.push("Password must contain at least one uppercase letter (A-Z)");
    }
    
    // At least one lowercase letter
    if (!/[a-z]/.test(password)) {
        errors.push("Password must contain at least one lowercase letter (a-z)");
    }
    
    // At least one number
    if (!/\d/.test(password)) {
        errors.push("Password must contain at least one number (0-9)");
    }
    
    // At least one special character
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        errors.push("Password must contain at least one special character (!@#$%^&* etc.)");
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

// ===== USER AUTHENTICATION =====

/**
 * Authenticate a user
 */
function authenticateUser(username, password) {
    console.log('Attempting authentication for:', username);
    
    if (!username || !password) {
        return {
            success: false,
            message: "Username and password are required"
        };
    }
    
    // Normalize username for lookup
    const normalizedUsername = normalizeUsername(username);
    console.log('Normalized username:', normalizedUsername);
    
    // Special case: Demo/Guest login
    const isDemoAttempt = username.toLowerCase().includes('demo') || 
                         username.toLowerCase().includes('guest') || 
                         normalizedUsername === 'demostudent';
    
    if (isDemoAttempt && password === 'Demo123!') {
        console.log('Demo user login successful');
        
        // Ensure demo user exists in database
        const usersData = loadUsers();
        if (!usersData.users || !usersData.users.demostudent) {
            // Create demo user if it doesn't exist
            usersData.users = usersData.users || {};
            usersData.users.demostudent = {
                name: "Demo",
                surname: "Student",
                displayName: "Demo Student",
                password: "Demo123!",
                phone: "+27123456789",
                created: new Date().toISOString(),
                progress: {
                    test1: { completed: false, score: 0, date: null, time_taken: 0, answers: {} },
                    test2: { completed: false, score: 0, date: null, time_taken: 0, answers: {} },
                    test3: { completed: false, score: 0, date: null, time_taken: 0, answers: {} }
                },
                last_login: new Date().toISOString()
            };
            saveUsers(usersData);
        }
        
        return {
            success: true,
            message: "Demo login successful",
            user: usersData.users.demostudent,
            normalizedUsername: "demostudent",
            displayName: "Demo Student"
        };
    }
    
    // Regular user authentication
    const user = getUserByUsername(username);
    
    if (!user) {
        console.log('User not found:', normalizedUsername);
        return {
            success: false,
            message: "User not found. Please check your name."
        };
    }
    
    // Check password
    if (user.password !== password) {
        console.log('Incorrect password for:', normalizedUsername);
        return {
            success: false,
            message: "Incorrect password. Please try again."
        };
    }
    
    // Update last login
    const usersData = loadUsers();
    if (usersData.users && usersData.users[normalizedUsername]) {
        usersData.users[normalizedUsername].last_login = new Date().toISOString();
    } else if (usersData[normalizedUsername]) {
        usersData[normalizedUsername].last_login = new Date().toISOString();
    }
    saveUsers(usersData);
    
    console.log('Login successful for:', normalizedUsername);
    return {
        success: true,
        message: "Login successful",
        user: user,
        normalizedUsername: normalizedUsername,
        displayName: user.displayName || `${user.name} ${user.surname}`
    };
}

/**
 * Register a new user
 */
function registerUser(fullName, userData) {
    console.log('Registering user:', fullName);
    
    const normalizedUsername = normalizeUsername(fullName);
    
    // Check if user already exists
    if (usernameExists(normalizedUsername)) {
        console.log('User already exists:', normalizedUsername);
        return false;
    }
    
    // Load current users
    const usersData = loadUsers();
    
    // Ensure users structure exists
    usersData.users = usersData.users || {};
    
    // Add new user with normalized username as key
    usersData.users[normalizedUsername] = userData;
    
    // Save to storage
    const success = saveUsers(usersData);
    
    if (success) {
        console.log('User registered successfully:', normalizedUsername);
        return true;
    } else {
        console.log('Failed to register user:', normalizedUsername);
        return false;
    }
}

// ===== USER PROGRESS MANAGEMENT =====

/**
 * Get user progress
 */
function getUserProgress(username) {
    const user = getUserByUsername(username);
    return user ? user.progress : null;
}

/**
 * Update user test progress
 */
function updateTestProgress(username, testNumber, score, timeTaken, answers) {
    const normalizedUsername = normalizeUsername(username);
    const usersData = loadUsers();
    
    if (!usersData.users || !usersData.users[normalizedUsername]) {
        console.log('User not found for progress update:', normalizedUsername);
        return false;
    }
    
    const testKey = `test${testNumber}`;
    
    usersData.users[normalizedUsername].progress[testKey] = {
        completed: true,
        score: score,
        date: new Date().toISOString(),
        time_taken: timeTaken,
        answers: answers
    };
    
    const success = saveUsers(usersData);
    console.log('Progress updated for', normalizedUsername, testKey, success ? 'successfully' : 'failed');
    return success;
}

/**
 * Get unlocked tests for user
 */
function getUnlockedTests(username) {
    const progress = getUserProgress(username);
    if (!progress) {
        console.log('No progress found for', username, '- starting with test 1');
        return [1]; // Always start with test 1
    }
    
    const unlocked = [1]; // Test 1 is always unlocked
    
    if (progress.test1 && progress.test1.completed && progress.test1.score >= 75) {
        unlocked.push(2); // Unlock test 2
    }
    
    if (progress.test2 && progress.test2.completed && progress.test2.score >= 75) {
        unlocked.push(3); // Unlock test 3
    }
    
    console.log('Unlocked tests for', username, ':', unlocked);
    return unlocked;
}

/**
 * Check if user exists (for register.html)
 */
function checkUserExists(username) {
    return usernameExists(username);
}

/**
 * Get current user from session
 */
function getCurrentUser() {
    return localStorage.getItem('hmv_current_user') || sessionStorage.getItem('hmv_user');
}

/**
 * Logout current user
 */
function logoutUser() {
    const currentUser = getCurrentUser();
    console.log('Logging out user:', currentUser);
    
    // Clear all session data
    localStorage.removeItem('hmv_current_user');
    sessionStorage.removeItem('hmv_user');
    localStorage.removeItem('hmv_user_data');
    
    // BUT KEEP the remember me credentials if remember me was checked
    const rememberMe = localStorage.getItem('hmv_remember_user') === 'true';
    if (!rememberMe) {
        // Only clear credentials if remember me was NOT checked
        localStorage.removeItem('hmv_username');
        localStorage.removeItem('hmv_password');
    }
    
    console.log('User logged out successfully');
}


// ===== PASSWORD RECOVERY FUNCTIONS =====

function initiatePasswordRecovery(username, phone) {
    const normalizedUsername = normalizeUsername(username);
    const user = getUserByUsername(username);
    
    if (!user) {
        return {
            success: false,
            message: "No account found with these details"
        };
    }
    
    // Verify phone number
    if (user.phone !== phone) {
        return {
            success: false,
            message: "Phone number does not match our records"
        };
    }
    
    // Generate OTP (6 digits)
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = Date.now() + 5 * 60 * 1000; // 5 minutes
    
    // Store OTP temporarily
    sessionStorage.setItem('hmv_recovery_otp', otp);
    sessionStorage.setItem('hmv_recovery_expires', otpExpires.toString());
    sessionStorage.setItem('hmv_recovery_user', normalizedUsername);
    
    console.log(`SMS would be sent to ${phone}: Your HMV verification code is ${otp}`);
    
    return {
        success: true,
        message: "Verification code sent",
        otp: otp,
        phone: phone
    };
}

function verifyRecoveryOTP(otp) {
    const storedOTP = sessionStorage.getItem('hmv_recovery_otp');
    const expires = parseInt(sessionStorage.getItem('hmv_recovery_expires') || '0');
    
    if (!storedOTP || Date.now() > expires) {
        return {
            success: false,
            message: "Verification code has expired"
        };
    }
    
    if (storedOTP !== otp) {
        return {
            success: false,
            message: "Invalid verification code"
        };
    }
    
    return {
        success: true,
        message: "OTP verified successfully",
        username: sessionStorage.getItem('hmv_recovery_user')
    };
}

function updateUserPassword(username, newPassword) {
    const normalizedUsername = normalizeUsername(username);
    const usersData = loadUsers();
    
    if (!usersData.users || !usersData.users[normalizedUsername]) {
        return {
            success: false,
            message: "User not found"
        };
    }
    
    // Validate new password
    const passwordValidation = validatePassword(newPassword);
    if (!passwordValidation.isValid) {
        return {
            success: false,
            message: "New password does not meet requirements"
        };
    }
    
    // Update password
    usersData.users[normalizedUsername].password = newPassword;
    
    // Clear recovery data
    sessionStorage.removeItem('hmv_recovery_otp');
    sessionStorage.removeItem('hmv_recovery_expires');
    sessionStorage.removeItem('hmv_recovery_user');
    
    if (saveUsers(usersData)) {
        return {
            success: true,
            message: "Password updated successfully"
        };
    } else {
        return {
            success: false,
            message: "Failed to update password"
        };
    }
}

// ===== EXPORT FUNCTIONS TO WINDOW OBJECT =====

if (typeof window !== 'undefined') {
    window.loadUsers = loadUsers;
    window.saveUsers = saveUsers;
    window.normalizeUsername = normalizeUsername;
    window.getUserByUsername = getUserByUsername;
    window.usernameExists = usernameExists;
    window.validatePassword = validatePassword;
    window.registerUser = registerUser;
    window.authenticateUser = authenticateUser;
    window.initiatePasswordRecovery = initiatePasswordRecovery;
    window.verifyRecoveryOTP = verifyRecoveryOTP;
    window.updateUserPassword = updateUserPassword;
    window.getUserProgress = getUserProgress;
    window.updateTestProgress = updateTestProgress;
    window.getUnlockedTests = getUnlockedTests;
    window.getCurrentUser = getCurrentUser;
    window.logoutUser = logoutUser;
    window.checkUserExists = checkUserExists;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    // Make sure we have initial user data
    const users = loadUsers();
    console.log('HMV Authentication System Initialized');
    console.log('Registered users:', Object.keys(users.users || users));
});