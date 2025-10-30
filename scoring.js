// CTF Scoring System
// This file manages user progress, scoring, and results tracking

const CHALLENGE_SCORES = {
    1: 100,  // Base64 Dekriptasiya
    2: 150,  // Komanda İcra Sistemi
    3: 200,  // OAuth/Auth
    4: 250,  // Google Dorking
    5: 300,  // Root Shell
    6: 500,  // Final Boss
    7: 200,  // File CMD Execution
    8: 300,  // SQL Injection
    9: 350,  // Windows Forensics
    10: 400, // Password Cracking
    11: 450  // Wireless Attack
};

// Check if user is logged in
function checkAuth() {
    const currentUser = localStorage.getItem('ctf_current_user');
    if (!currentUser) {
        alert('⚠️ Əvvəlcə giriş etməlisiniz!');
        window.location.href = 'login.html';
        return null;
    }
    return JSON.parse(currentUser);
}

// Update user score when challenge is completed
function completeChallenge(challengeNumber) {
    const user = checkAuth();
    if (!user) return;

    // Check if already completed
    if (user.completedChallenges.includes(challengeNumber)) {
        console.log(`Challenge ${challengeNumber} already completed`);
        return;
    }

    // Add score
    const score = CHALLENGE_SCORES[challengeNumber] || 0;
    user.score += score;
    user.completedChallenges.push(challengeNumber);

    // Update current user
    localStorage.setItem('ctf_current_user', JSON.stringify(user));

    // Update results
    updateResults(user, challengeNumber, score);

    // Show completion message
    showCompletionNotification(challengeNumber, score);
}

// Update global results
function updateResults(user, challengeNumber, score) {
    let results = JSON.parse(localStorage.getItem('ctf_results') || '[]');

    // Find user in results
    const userIndex = results.findIndex(u => u.username === user.username);

    if (userIndex >= 0) {
        // Update existing user
        results[userIndex].totalScore = user.score;
        results[userIndex].completedChallenges = user.completedChallenges;
        results[userIndex].lastActive = new Date().toISOString();

        // Add attempt log
        if (!results[userIndex].attempts) {
            results[userIndex].attempts = [];
        }
        results[userIndex].attempts.push({
            challenge: challengeNumber,
            score: score,
            timestamp: new Date().toISOString()
        });
    } else {
        // Create new user in results
        results.push({
            username: user.username,
            totalScore: user.score,
            completedChallenges: user.completedChallenges,
            attempts: [{
                challenge: challengeNumber,
                score: score,
                timestamp: new Date().toISOString()
            }],
            firstLogin: new Date().toISOString(),
            lastActive: new Date().toISOString()
        });
    }

    localStorage.setItem('ctf_results', JSON.stringify(results));
}

// Show completion notification
function showCompletionNotification(challengeNumber, score) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 255, 0, 0.95);
        color: #000;
        padding: 20px 30px;
        border-radius: 10px;
        font-family: 'Courier New', monospace;
        font-size: 1.2em;
        font-weight: bold;
        box-shadow: 0 0 30px rgba(0, 255, 0, 0.5);
        z-index: 10000;
        animation: slideIn 0.5s ease-out;
    `;

    notification.innerHTML = `
        🎉 Challenge ${challengeNumber} Tamamlandı!<br>
        <span style="font-size: 1.5em;">+${score} XAL</span>
    `;

    document.body.appendChild(notification);

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.5s reverse';
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

// Get user current progress
function getUserProgress() {
    const user = checkAuth();
    if (!user) return null;

    return {
        username: user.username,
        score: user.score,
        completedChallenges: user.completedChallenges,
        totalChallenges: Object.keys(CHALLENGE_SCORES).length,
        completionPercentage: Math.round((user.completedChallenges.length / Object.keys(CHALLENGE_SCORES).length) * 100)
    };
}

// Check if challenge is unlocked (sequential unlocking)
function isChallengeUnlocked(challengeNumber) {
    const user = checkAuth();
    if (!user) return false;

    // Challenge 1 is always unlocked
    if (challengeNumber === 1) return true;

    // Check if previous challenge is completed
    return user.completedChallenges.includes(challengeNumber - 1);
}

// Add user info display to page
function displayUserInfo() {
    const user = checkAuth();
    if (!user) return;

    const userInfoDiv = document.createElement('div');
    userInfoDiv.id = 'user-info';
    userInfoDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.9);
        border: 2px solid #00ff00;
        padding: 15px 20px;
        border-radius: 10px;
        color: #00ff00;
        font-family: 'Courier New', monospace;
        z-index: 9999;
        min-width: 200px;
    `;

    const progress = getUserProgress();

    userInfoDiv.innerHTML = `
        <div style="font-size: 0.9em; margin-bottom: 10px;">
            <strong>👤 ${user.username}</strong>
        </div>
        <div style="font-size: 1.2em; color: #ffff00; margin-bottom: 5px;">
            ⭐ ${user.score} XAL
        </div>
        <div style="font-size: 0.85em; color: #aaffaa;">
            ${progress.completedChallenges}/${progress.totalChallenges} Tamamlandı (${progress.completionPercentage}%)
        </div>
        <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #00ff00;">
            <a href="leaderboard.html" style="color: #00ffff; text-decoration: none; font-size: 0.85em;">
                📊 Leaderboard
            </a>
        </div>
    `;

    document.body.appendChild(userInfoDiv);
}

// Initialize scoring system on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', displayUserInfo);
} else {
    displayUserInfo();
}

// Export functions for use in challenge pages
window.CTF = {
    checkAuth,
    completeChallenge,
    getUserProgress,
    isChallengeUnlocked,
    CHALLENGE_SCORES
};
