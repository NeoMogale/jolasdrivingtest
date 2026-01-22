// app.js - Complete Professional Driving Test with Sequential System

// ===== DOM ELEMENTS =====
// Test Series Selection Screen
const testSeriesScreen = document.getElementById('test-series-selection');
const testScreen = document.getElementById('test-screen');
const resultsScreen = document.getElementById('results-screen');

// Test Series Cards
const test1Card = document.getElementById('test1-card');
const test2Card = document.getElementById('test2-card');
const test3Card = document.getElementById('test3-card');
const startTest1Btn = document.getElementById('start-test1');
const startTest2Btn = document.getElementById('start-test2');
const startTest3Btn = document.getElementById('start-test3');

// Test Series Progress
const test1Score = document.getElementById('test1-score');
const test2Score = document.getElementById('test2-score');
const test3Score = document.getElementById('test3-score');
const progressStep1 = document.getElementById('progress-step-1');
const progressStep2 = document.getElementById('progress-step-2');
const progressStep3 = document.getElementById('progress-step-3');
const stepStatus1 = document.getElementById('step-status-1');
const stepStatus2 = document.getElementById('step-status-2');
const stepStatus3 = document.getElementById('step-status-3');
const stepScore1 = document.getElementById('step-score-1');
const stepScore2 = document.getElementById('step-score-2');
const stepScore3 = document.getElementById('step-score-3');
const connector12 = document.getElementById('connector-1-2');
const connector23 = document.getElementById('connector-2-3');

// Overall Stats
const completedCount = document.getElementById('completed-count');
const averageScore = document.getElementById('average-score');
const lastAttempt = document.getElementById('last-attempt');

// Test Configuration
const timeLimitSelect = document.getElementById('time-limit');
const questionOrderRadios = document.querySelectorAll('input[name="question-order"]');
const resetProgressBtn = document.getElementById('reset-progress');

// Test Screen Elements
const backToSeriesBtn = document.getElementById('back-to-series');
const currentTestTitle = document.getElementById('current-test-title');
const testSubtitle = document.getElementById('test-subtitle');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const timerElement = document.getElementById('timer');
const correctCountElement = document.getElementById('correct-count');
const incorrectCountElement = document.getElementById('incorrect-count');
const questionNumberElement = document.getElementById('question-number');
const totalQuestionsElement = document.getElementById('total-questions');
const testIndicator = document.getElementById('test-indicator');
const questionTextElement = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionImage = document.getElementById('question-image');
const imagePlaceholder = document.getElementById('image-placeholder');
const captionText = document.getElementById('caption-text');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const markBtn = document.getElementById('mark-btn');
const submitTestBtn = document.getElementById('submit-test-btn');
const answerFeedback = document.getElementById('answer-feedback');
const feedbackContent = document.getElementById('feedback-content');
const closeFeedbackBtn = document.getElementById('close-feedback');
const questionSidebar = document.getElementById('question-sidebar');
const questionGrid = document.getElementById('question-grid');
const toggleSidebarBtn = document.getElementById('toggle-sidebar');

// Results Screen Elements
const resultsTestName = document.getElementById('results-test-name');
const completionDateElement = document.getElementById('completion-date');
const scorePercentElement = document.getElementById('score-percent');
const circleProgress = document.getElementById('progress-circle');
const resultCorrectElement = document.getElementById('result-correct');
const resultIncorrectElement = document.getElementById('result-incorrect');
const resultSkippedElement = document.getElementById('result-skipped');
const resultTotalElement = document.getElementById('result-total');
const passFailBadge = document.getElementById('pass-fail-badge');
const neededScoreElement = document.getElementById('needed-score');
const timeTakenElement = document.getElementById('time-taken');
const averageTimeElement = document.getElementById('average-time');
const accuracyRateElement = document.getElementById('accuracy-rate');
const seriesProgressElement = document.getElementById('series-progress');

// Next Test Card
const nextTestCard = document.getElementById('next-test-card');
const passedTestName = document.getElementById('passed-test-name');
const startNextTestBtn = document.getElementById('start-next-test');
const reviewResultsBtn = document.getElementById('review-results');

// Results Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchAnswersInput = document.getElementById('search-answers');
const searchAnswersBtn = document.querySelector('.search-btn');
const answersList = document.getElementById('answers-list');

// Results Actions
const retakeTestBtn = document.getElementById('retake-test-btn');
const backToSeriesBtn2 = document.getElementById('back-to-series-btn');
const printResultsBtn = document.getElementById('print-results-btn');

/**
 * Update timer display with color coding
 */
function updateTimerDisplayWithSpectrum() {
    if (!timerElement || !appState.timeRemaining) return;
    
    const minutes = Math.floor(appState.timeRemaining / 60);
    const seconds = appState.timeRemaining % 60;
    const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Update timer text
    timerElement.textContent = formattedTime;
    
    // Update time left text
    const timeLeftText = document.getElementById('time-left-text');
    if (timeLeftText) {
        timeLeftText.textContent = `${formattedTime} remaining`;
    }
    
    // Calculate progress percentage for spectrum (0% = time's up, 100% = full time)
    const progressPercentage = (appState.timeRemaining / (testConfig.timeLimit * 60)) * 100;
    
    // Update spectrum progress (fills from right to left)
    const spectrumProgress = document.getElementById('timer-spectrum-progress');
    if (spectrumProgress) {
        spectrumProgress.style.width = `${100 - progressPercentage}%`;
    }
    
    // Update timer color and show warnings based on time left
    const warningElement = document.getElementById('timer-warning');
    const warningText = document.getElementById('warning-text');
    
    // Remove all color classes first
    timerElement.classList.remove('timer-green', 'timer-yellow', 'timer-red');
    
    if (appState.timeRemaining <= 5 * 60) { // 5 minutes or less
        timerElement.classList.add('timer-red');
        if (warningElement) {
            warningElement.className = 'timer-warning red';
            warningElement.style.display = 'flex';
            if (warningText) warningText.textContent = 'Only 5 minutes left! Finish your test!';
        }
    } 
    else if (appState.timeRemaining <= 30 * 60) { // 30 minutes or less
        timerElement.classList.add('timer-yellow');
        if (warningElement) {
            warningElement.className = 'timer-warning yellow';
            warningElement.style.display = 'flex';
            if (warningText) warningText.textContent = '30 minutes left - Keep going!';
        }
    } 
    else { // More than 30 minutes
        timerElement.classList.add('timer-green');
        if (warningElement) {
            warningElement.style.display = 'none';
        }
    }
    
    // Handle time up
    if (appState.timeRemaining <= 0) {
        if (timerElement) {
            timerElement.textContent = "00:00";
            timerElement.classList.add('timer-red');
        }
        if (timeLeftText) {
            timeLeftText.textContent = 'Time is up!';
        }
        if (spectrumProgress) {
            spectrumProgress.style.width = '100%';
        }
        if (warningElement) {
            warningElement.style.display = 'none';
        }
        
        // Auto-submit test when time is up
        clearInterval(appState.timerInterval);
        setTimeout(() => {
            submitTest();
        }, 1000);
    }
}








// ===== APPLICATION STATE =====
let appState = {
    currentTest: null,
    currentTestNumber: 1,
    currentQuestions: [],
    currentQuestionIndex: 0,
    userAnswers: [],
    markedQuestions: new Set(),
    testStartTime: null,
    timeRemaining: 0,
    timerInterval: null,
    testCompleted: false,
    testResults: null,
    seriesProgress: {
        test1: { completed: false, score: 0, date: null, attempts: [] },
        test2: { completed: false, score: 0, date: null, attempts: [] },
        test3: { completed: false, score: 0, date: null, attempts: [] }
    },
    currentUser: null,
    userProgress: null
};

// ===== TEST CONFIGURATION =====
const testConfig = {
    timeLimit: 60,
    questionOrder: 'sequential', // Default to sequential for first attempt
    showAnswers: 'end' // Only at end of test
};

// ===== UTILITY FUNCTIONS =====

/**
 * Shuffle array using Fisher-Yates algorithm
 */
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

/**
 * Format time in MM:SS format
 */
function formatTime(seconds) {
    if (seconds < 0) seconds = 0;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

/**
 * Format date for display with time
 */
function formatDate(date) {
    if (!(date instanceof Date)) {
        date = new Date(date);
    }
    
    return date.toLocaleDateString('en-ZA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

/**
 * Get selected radio button value
 */
function getSelectedRadioValue(name) {
    const radio = document.querySelector(`input[name="${name}"]:checked`);
    return radio ? radio.value : null;
}

/**
 * Calculate percentage
 */
function calculatePercentage(part, total) {
    if (total === 0) return 0;
    return Math.round((part / total) * 100);
}

/**
 * Save progress to localStorage (USER-SPECIFIC)
 */
function saveProgress() {
    if (!appState.currentUser) {
        console.error('Cannot save progress: No user logged in');
        return;
    }
    
    const progress = {
        seriesProgress: appState.seriesProgress,
        lastUpdated: new Date().toISOString(),
        user: appState.currentUser  // Track which user this belongs to
    };
    
    // Save under user-specific key
    localStorage.setItem(`hmvTestSeriesProgress_${appState.currentUser}`, JSON.stringify(progress));
    console.log('Progress saved for user:', appState.currentUser);
}

/**
 * Load progress from localStorage (USER-SPECIFIC)
 */
function loadProgress() {
    if (!appState.currentUser) {
        console.log('No user logged in, cannot load progress');
        return false;
    }
    
    try {
        const saved = localStorage.getItem(`hmvTestSeriesProgress_${appState.currentUser}`);
        if (saved) {
            const progress = JSON.parse(saved);
            appState.seriesProgress = progress.seriesProgress || appState.seriesProgress;
            console.log('Progress loaded for user:', appState.currentUser);
            return true;
        }
    } catch (error) {
        console.error('Error loading progress:', error);
    }
    return false;
}

/**
 * Reset all progress (USER-SPECIFIC)
 */
function resetAllProgress() {
    if (confirm('Are you sure you want to reset all progress? This will clear all test results and start from Test 1 again.')) {
         appState.seriesProgress = {
            test1: { 
                completed: false, 
                score: 0, 
                date: null, 
                attempts: appState.seriesProgress.test1?.attempts || [] 
            },
            test2: { 
                completed: false, 
                score: 0, 
                date: null, 
                attempts: appState.seriesProgress.test2?.attempts || [] 
            },
            test3: { 
                completed: false, 
                score: 0, 
                date: null, 
                attempts: appState.seriesProgress.test3?.attempts || [] 
            }
        };
        
           // Reset all tests complete flag
        appState.allTestsComplete = false;



         // Save progress (attempts are preserved)
        saveProgress();


        updateSeriesUI();
        alert('All progress has been reset. You can now start from Test 1 again.');
    }
}

/**
 * Get color based on score
 */
function getScoreColor(score) {
    if (score >= 75) return '#2ecc71'; // Green for distinction
    if (score >= 50) return '#f39c12'; // Yellow for pass
    return '#e74c3c'; // Red for fail
}

/**
 * Get score badge class
 */
function getScoreBadgeClass(score) {
    if (score >= 75) return 'distinction';
    if (score >= 50) return 'pass';
    return 'fail';
}

/**
 * Get user's test attempt history for a specific test
 */
function getUserTestHistory(testNumber) {
    const testKey = `test${testNumber}`;
    return appState.seriesProgress[testKey]?.attempts || [];
}

/**
 * Check if this is user's first attempt for current test
 */
function isFirstAttempt(testNumber) {
    const history = getUserTestHistory(testNumber);
    return history.length === 0;
}

/**
 * Save test attempt to history
 */
function saveTestAttempt(testNumber, score, timeTaken, answers, markedQuestions = []) {
    const testKey = `test${testNumber}`;
    
    if (!appState.seriesProgress[testKey]) {
        appState.seriesProgress[testKey] = { completed: false, score: 0, date: null, attempts: [] };
    }
    
    const questions = drivingQuestions.questions[testKey];
    const questionDetails = [];
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    
    // Calculate correct/incorrect and build question details
    answers.forEach((answer, index) => {
        const question = questions[index];
        const isCorrect = answer !== null && answer === question.correctAnswer;
        const isSkipped = answer === null;
        
        if (isCorrect) {
            correctAnswers++;
        } else if (!isSkipped) {
            incorrectAnswers++;
        }
        
        // Build detailed question info for history
        questionDetails.push({
            questionNumber: index + 1,
            questionText: question.text,
            options: question.options,
            userAnswer: answer,
            userAnswerText: answer !== null ? question.options[answer] : null,
            correctAnswer: question.correctAnswer,
            correctAnswerText: question.options[question.correctAnswer],
            isCorrect: isCorrect,
            isSkipped: isSkipped,
            isMarked: markedQuestions.has(index),
            category: question.category,
            image: question.image,
            note: question.note
        });
    });
    
    const attempt = {
        id: Date.now(),
        date: new Date().toISOString(),
        score: score,
        timeTaken: timeTaken,
        totalQuestions: answers.length,
        correctAnswers: correctAnswers,
        incorrectAnswers: incorrectAnswers,
        markedQuestions: Array.from(markedQuestions),
        questionDetails: questionDetails,  // Save detailed question data
        answers: answers.map((answer, index) => ({
            questionIndex: index,
            userAnswer: answer,
            isMarked: markedQuestions.has(index)
        }))
    };
    
    appState.seriesProgress[testKey].attempts.push(attempt);
    
    // ===== IMPORTANT FIX =====
    // Always mark as completed when test is submitted
    appState.seriesProgress[testKey].completed = true; // CHANGED from score >= 50
    appState.seriesProgress[testKey].score = score;
    appState.seriesProgress[testKey].date = attempt.date;
    // ========================
    
    // Check if all tests are now completed
    const allCompleted = appState.seriesProgress.test1.completed && 
                         appState.seriesProgress.test2.completed && 
                         appState.seriesProgress.test3.completed;
    
    if (allCompleted) {
        appState.allTestsComplete = true;
    }
    
    saveProgress();
    
    // Update overall stats immediately
    updateOverallStats();
    
    return attempt;
}

// Function to load and display question image
function loadQuestionImage(imagePath) {
    const imageContainer = document.getElementById('image-container');
    const questionImage = document.getElementById('question-image');
    const imagePlaceholder = document.getElementById('image-placeholder');
    const imageCaption = document.getElementById('image-caption');
    const captionText = document.getElementById('caption-text');
    
    // Reset
    questionImage.style.display = 'none';
    questionImage.src = '';
    questionImage.classList.remove('loaded');
    imagePlaceholder.style.display = 'flex';
    
    // If no image path or placeholder text
    if (!imagePath || imagePath === '' || imagePath === 'none') {
        imageContainer.style.display = 'none';
        imageCaption.style.display = 'none';
        return;
    }
    
    // Show the container
    imageContainer.style.display = 'flex';
    imageCaption.style.display = 'flex';
    
    // Set caption based on test
    const testName = currentTest.replace('test', 'Test ');
    captionText.textContent = `${testName} Question ${currentQuestionIndex + 1}`;
    
    // Try to load the image
    const img = new Image();
    
    img.onload = function() {
        questionImage.src = imagePath;
        questionImage.style.display = 'block';
        questionImage.classList.add('loaded');
        imagePlaceholder.style.display = 'none';
        
        // Add fade-in animation
        questionImage.style.animation = 'fadeIn 0.5s ease';
    };
    
    img.onerror = function() {
        // Image failed to load
        console.warn(`Failed to load image: ${imagePath}`);
        imagePlaceholder.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <p>Image not available</p>
            <small>${imagePath.split('/').pop()}</small>
        `;
        imagePlaceholder.style.display = 'flex';
        questionImage.style.display = 'none';
    };
    
    img.src = imagePath;
    
    // Set a timeout to handle slow loading
    setTimeout(() => {
        if (!questionImage.classList.contains('loaded') && questionImage.src) {
            imagePlaceholder.innerHTML = `
                <i class="fas fa-spinner fa-spin"></i>
                <p>Loading image...</p>
            `;
        }
    }, 1000);
}

// ===== SERIES PROGRESS MANAGEMENT =====

function updateSeriesUI() {
    const progress = appState.seriesProgress;
    
    // Reset all cards first
    [test1Card, test2Card, test3Card].forEach(card => {
        card.classList.remove('current', 'completed', 'locked');
        card.style.borderColor = ''; // Reset border color
    });
    
    // ==== TEST 1 CARD ====
    if (progress.test1.score > 0 || progress.test1.completed) {
        test1Card.classList.add('completed');
        test1Score.innerHTML = `<i class="fas fa-trophy"></i><span>Score: ${progress.test1.score}%</span>`;
        startTest1Btn.innerHTML = '<i class="fas fa-redo"></i> Retake Test 1';
        stepStatus1.textContent = 'Completed';
        stepScore1.textContent = `Score: ${progress.test1.score}%`;
        progressStep1.classList.remove('current', 'locked');
        progressStep1.classList.add('completed');
        connector12.classList.add('active');
        
        // Set border color based on score (REQUIREMENT #9)
        test1Card.style.borderColor = getScoreColor(progress.test1.score);
        test1Card.style.borderWidth = '3px';
        test1Card.style.borderStyle = 'solid';
    } else {
        test1Card.classList.add('current');
        test1Score.innerHTML = '<i class="fas fa-play-circle"></i><span>Ready to start</span>';
        startTest1Btn.innerHTML = '<i class="fas fa-play-circle"></i> Start Test 1';
        stepStatus1.textContent = 'Current Test';
        stepScore1.textContent = 'Score: --';
        progressStep1.classList.remove('completed', 'locked');
        progressStep1.classList.add('current');
        connector12.classList.remove('active');
    }
    
    // ==== TEST 2 CARD ==== (REQUIREMENT #10 - Always unlock after Test 1 attempt)
    if (progress.test1.score > 0) { // Changed from completed && score >= 50
        if (progress.test2.score > 0 || progress.test2.completed) {
            test2Card.classList.add('completed');
            test2Score.innerHTML = `<i class="fas fa-trophy"></i><span>Score: ${progress.test2.score}%</span>`;
            startTest2Btn.innerHTML = '<i class="fas fa-redo"></i> Retake Test 2';
            startTest2Btn.disabled = false;
            stepStatus2.textContent = 'Completed';
            stepScore2.textContent = `Score: ${progress.test2.score}%`;
            progressStep2.classList.remove('current', 'locked');
            progressStep2.classList.add('completed');
            connector23.classList.add('active');
            
            // Set border color based on score
            test2Card.style.borderColor = getScoreColor(progress.test2.score);
            test2Card.style.borderWidth = '3px';
            test2Card.style.borderStyle = 'solid';
        } else {
            test2Card.classList.add('current');
            test2Score.innerHTML = '<i class="fas fa-play-circle"></i><span>Ready to start</span>';
            startTest2Btn.innerHTML = '<i class="fas fa-play-circle"></i> Start Test 2';
            startTest2Btn.disabled = false;
            stepStatus2.textContent = 'Current Test';
            stepScore2.textContent = 'Score: --';
            progressStep2.classList.remove('locked', 'completed');
            progressStep2.classList.add('current');
            connector23.classList.remove('active');
        }
    } else {
        test2Card.classList.add('locked');
        test2Score.innerHTML = '<i class="fas fa-lock"></i><span>Complete Test 1 First</span>';
        startTest2Btn.disabled = true;
        startTest2Btn.innerHTML = '<i class="fas fa-lock"></i> Locked';
        stepStatus2.textContent = 'Locked';
        stepScore2.textContent = 'Score: --';
        progressStep2.classList.remove('current', 'completed');
        progressStep2.classList.add('locked');
        connector23.classList.remove('active');
    }
    
    // ==== TEST 3 CARD ==== (REQUIREMENT #10 - Always unlock after Test 2 attempt)
    if (progress.test2.score > 0) { // Changed from completed && score >= 50
        if (progress.test3.score > 0 || progress.test3.completed) {
            test3Card.classList.add('completed');
            test3Score.innerHTML = `<i class="fas fa-trophy"></i><span>Score: ${progress.test3.score}%</span>`;
            startTest3Btn.innerHTML = '<i class="fas fa-redo"></i> Retake Test 3';
            startTest3Btn.disabled = false;
            stepStatus3.textContent = 'Completed';
            stepScore3.textContent = `Score: ${progress.test3.score}%`;
            progressStep3.classList.remove('current', 'locked');
            progressStep3.classList.add('completed');
            
            // Set border color based on score
            test3Card.style.borderColor = getScoreColor(progress.test3.score);
            test3Card.style.borderWidth = '3px';
            test3Card.style.borderStyle = 'solid';
        } else {
            test3Card.classList.add('current');
            test3Score.innerHTML = '<i class="fas fa-play-circle"></i><span>Ready to start</span>';
            startTest3Btn.innerHTML = '<i class="fas fa-play-circle"></i> Start Test 3';
            startTest3Btn.disabled = false;
            stepStatus3.textContent = 'Current Test';
            stepScore3.textContent = 'Score: --';
            progressStep3.classList.remove('locked', 'completed');
            progressStep3.classList.add('current');
        }
    } else {
        test3Card.classList.add('locked');
        test3Score.innerHTML = '<i class="fas fa-lock"></i><span>Complete Test 2 First</span>';
        startTest3Btn.disabled = true;
        startTest3Btn.innerHTML = '<i class="fas fa-lock"></i> Locked';
        stepStatus3.textContent = 'Locked';
        stepScore3.textContent = 'Score: --';
        progressStep3.classList.remove('current', 'completed');
        progressStep3.classList.add('locked');
    }
    
    // Update overall stats
    updateOverallStats();
}


/**
 * Update overall statistics
 */
/**
 * Update overall statistics
 */
function updateOverallStats() {
    const progress = appState.seriesProgress;
    let completedInCurrentAttempt = 0;
    let totalScore = 0;
    let lastDate = null;
    let lastTestName = null;
    let latestTestData = null;
    
    // Find the latest attempt across all tests to determine current attempt number
    let currentAttemptNumber = 0;
    let latestOverallAttempt = null;
    
    // First, find the latest attempt across ALL tests
    for (const testKey in progress) {
        const test = progress[testKey];
        if (test.attempts && test.attempts.length > 0) {
            const latestTestAttempt = test.attempts[test.attempts.length - 1];
            
            if (!latestOverallAttempt || new Date(latestTestAttempt.date) > new Date(latestOverallAttempt.date)) {
                latestOverallAttempt = latestTestAttempt;
                latestTestData = test;
                lastTestName = testKey.replace('test', 'Test ');
            }
            
            // Track the highest attempt number
            currentAttemptNumber = Math.max(currentAttemptNumber, test.attempts.length);
        }
    }
    
    // Now, for current attempt, check which tests have been taken
    // A test is considered "in current attempt" if it has the same number of attempts as currentAttemptNumber
    for (const testKey in progress) {
        const test = progress[testKey];
        
        if (test.attempts && test.attempts.length === currentAttemptNumber) {
            // This test has been taken in the current attempt
            completedInCurrentAttempt++;
            
            // Get the score from this attempt
            const currentAttempt = test.attempts[currentAttemptNumber - 1];
            if (currentAttempt && currentAttempt.score > 0) {
                totalScore += currentAttempt.score;
            }
        }
        
        // Also track the absolute latest attempt for "Last Attempt" display
        if (test.attempts && test.attempts.length > 0) {
            const latestTestAttempt = test.attempts[test.attempts.length - 1];
            const testDate = new Date(latestTestAttempt.date);
            
            if (!lastDate || testDate > lastDate) {
                lastDate = testDate;
                lastTestName = testKey.replace('test', 'Test ');
            }
        }
    }
    
    // Calculate average score for current attempt only
    const avgScore = completedInCurrentAttempt > 0 ? Math.round(totalScore / completedInCurrentAttempt) : 0;
    
    // Format last attempt display
    let lastAttemptText = '--';
    if (lastDate) {
        const formattedDate = formatDate(lastDate);
        lastAttemptText = `${lastTestName} on ${formattedDate}`;
        
        // Add attempt number if available
        if (latestTestData && latestTestData.attempts && latestTestData.attempts.length > 0) {
            const attemptNumber = latestTestData.attempts.length;
            lastAttemptText = `${lastTestName} on ${formattedDate}`;
        }
    }
    
    // Update UI elements
    if (completedCount) {
        completedCount.textContent = `${completedInCurrentAttempt}`;
        completedCount.title = `${completedInCurrentAttempt} of 3 tests completed in current attempt`;
    }
    
    if (averageScore) {
        averageScore.textContent = `${avgScore}%`;
        averageScore.style.color = getScoreColor(avgScore);
        averageScore.title = `Average score for current attempt: ${avgScore}%`;
    }
    
    if (lastAttempt) {
        lastAttempt.textContent = lastAttemptText;
        lastAttempt.title = `Most recent test: ${lastAttemptText}`;
    }
    
    console.log('Overall Stats:', {
        currentAttempt: currentAttemptNumber,
        completedInCurrentAttempt: completedInCurrentAttempt,
        totalScore: totalScore,
        avgScore: avgScore,
        lastDate: lastDate,
        lastTestName: lastTestName
    });
}

// ===== TEST INITIALIZATION =====

/**
 * Reset test state
 */
function resetTestState() {
    appState.currentQuestions = [];
    appState.currentQuestionIndex = 0;
    appState.userAnswers = [];
    appState.markedQuestions.clear();
    appState.testStartTime = null;
    appState.timeRemaining = 0;
    appState.testCompleted = false;
    appState.testResults = null;
    
    if (appState.timerInterval) {
        clearInterval(appState.timerInterval);
        appState.timerInterval = null;
    }

        // Reset timer display to initial state
    if (timerElement) {
        timerElement.textContent = formatTime(testConfig.timeLimit * 60);
        timerElement.classList.remove('timer-green', 'timer-yellow', 'timer-red');
        timerElement.classList.add('timer-green');
    }
    
    // Reset spectrum
    const spectrumProgress = document.getElementById('timer-spectrum-progress');
    if (spectrumProgress) {
        spectrumProgress.style.width = '0%';
    }
    
    // Hide warning
    const warningElement = document.getElementById('timer-warning');
    if (warningElement) {
        warningElement.style.display = 'none';
    }
}

function startTest(testNumber) {
    resetTestState();
    
    appState.currentTest = `test${testNumber}`;
    appState.currentTestNumber = testNumber;
    
    const testKey = `test${testNumber}`;
    let questions = drivingQuestions.questions[testKey];
    
    if (!questions || questions.length === 0) {
        alert(`Test ${testNumber} questions are not available.`);
        return;
    }
    
    // ==== CRITICAL FIX: Force sequential for first attempt, random for subsequent attempts ====
    const testHistory = getUserTestHistory(testNumber);
    const isFirstAttempt = testHistory.length === 0;
    
    if (isFirstAttempt) {
        // FIRST ATTEMPT: Force sequential order
        testConfig.questionOrder = 'sequential';
        // Disable random option, enable sequential
        const randomRadio = document.querySelector('input[value="random"]');
        const sequentialRadio = document.querySelector('input[value="sequential"]');
        if (randomRadio) {
            randomRadio.disabled = true;
            randomRadio.checked = false;
        }
        if (sequentialRadio) {
            sequentialRadio.disabled = false;
            sequentialRadio.checked = true;
        }
    } else {
        // SUBSEQUENT ATTEMPTS: Force random order
        testConfig.questionOrder = 'random';
        // Disable sequential option, enable random
        const randomRadio = document.querySelector('input[value="random"]');
        const sequentialRadio = document.querySelector('input[value="sequential"]');
        if (sequentialRadio) {
            sequentialRadio.disabled = true;
            sequentialRadio.checked = false;
        }
        if (randomRadio) {
            randomRadio.disabled = false;
            randomRadio.checked = true;
        }
    }
    
    // Apply the forced order
    if (testConfig.questionOrder === 'random') {
        questions = shuffleArray([...questions]);
    }
    // If sequential, keep original order
    
    // Rest of the function remains the same...
    appState.currentQuestions = questions;
    appState.userAnswers = new Array(questions.length).fill(null);
    appState.markedQuestions.clear();
    appState.currentQuestionIndex = 0;
    appState.testStartTime = new Date();
    appState.timeRemaining = testConfig.timeLimit * 60;
    appState.testCompleted = false;
    appState.testResults = null;
    
    // Hide correct/incorrect counters in test header
    const correctCounter = document.getElementById('correct-count').parentElement;
    const incorrectCounter = document.getElementById('incorrect-count').parentElement;
    if (correctCounter) correctCounter.style.display = 'none';
    if (incorrectCounter) incorrectCounter.style.display = 'none';
    
    // Update UI
    if (currentTestTitle) currentTestTitle.textContent = `Test ${testNumber}`;
    if (testSubtitle) testSubtitle.textContent = `Official Test Paper ${testNumber}`;
    if (testIndicator) testIndicator.textContent = `Test ${testNumber}`;
    if (totalQuestionsElement) totalQuestionsElement.textContent = questions.length;
    
    // Switch to test screen
    showTestScreen();
    
    // Start timer if time limit is set
    if (testConfig.timeLimit > 0) {
        startTimer();
    } else {
        if (timerElement) timerElement.textContent = "No time limit";
    }
    
    // Display first question
    displayQuestion(0);
    updateQuestionSidebar();
}

// ===== TEST SCREEN FUNCTIONS =====

function displayQuestion(index) {
    if (index < 0 || index >= appState.currentQuestions.length) return;
    
    const question = appState.currentQuestions[index];
    appState.currentQuestionIndex = index;
    
    // Update question number and text
    if (questionNumberElement) questionNumberElement.textContent = index + 1;
    if (questionTextElement) questionTextElement.textContent = question.text;
    
    // Update progress
    const progress = ((index + 1) / appState.currentQuestions.length) * 100;
    if (progressFill) progressFill.style.width = `${progress}%`;
    if (progressText) progressText.textContent = `Question ${index + 1} of ${appState.currentQuestions.length}`;
    
    // Update navigation buttons
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === appState.currentQuestions.length - 1;
    
    // Update mark button
    updateMarkButton();
    
    // Clear options container
    if (optionsContainer) optionsContainer.innerHTML = '';
    
    // Create options
    question.options.forEach((option, optionIndex) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        
        // Check if this option is selected
        if (appState.userAnswers[index] === optionIndex) {
            optionElement.classList.add('selected');
        }
        
        optionElement.innerHTML = `
            <div class="option-letter">${String.fromCharCode(65 + optionIndex)}</div>
            <div class="option-text">${option}</div>
        `;
        
        optionElement.addEventListener('click', () => selectOption(optionIndex));
        if (optionsContainer) optionsContainer.appendChild(optionElement);
    });
    
    // Update image - ADDED IMAGE LOADING
    updateQuestionImage(question);
    
    // Update sidebar
    updateQuestionSidebar();
    
    // Hide feedback if showing
    if (answerFeedback) answerFeedback.style.display = 'none';
}

function updateQuestionImage(question) {
    console.log("DEBUG: Question object:", question);
    console.log("DEBUG: Question has image field?", 'image' in question);
    console.log("DEBUG: Image value:", question.image);
    
    const imageContainer = document.getElementById('image-container');
    const questionImage = document.getElementById('question-image');
    const imagePlaceholder = document.getElementById('image-placeholder');
    const imageCaption = document.getElementById('image-caption');
    const captionText = document.getElementById('caption-text');
    
    // ===== IMPORTANT FIX: Check if question actually has an image =====
    let hasValidImage = false;
    let imagePath = '';
    
    if (question.image && 
        question.image !== 'none' && 
        question.image !== '' && 
        question.image !== undefined &&
        question.image !== 'images/images/' && // Check for empty image paths
        question.image !== 'images/' &&
        !question.image.includes('none')) {
        
        console.log("DEBUG: Question has image property:", question.image);
        
        // Handle different path formats
        if (question.image.startsWith('http')) {
            // It's already a full URL
            imagePath = question.image;
            hasValidImage = true;
        } else if (question.image.startsWith('images/')) {
            // Check if it's a valid image path (not just a directory)
            if (!question.image.endsWith('/') && question.image !== 'images') {
                imagePath = question.image;
                hasValidImage = true;
            }
        } else if (question.image.startsWith('/')) {
            imagePath = question.image;
            hasValidImage = true;
        } else if (question.image.trim() !== '') {
            // Non-empty string that's not a known placeholder
            imagePath = `images/${question.image}`;
            hasValidImage = true;
        }
        
        console.log("DEBUG: Final image path to load:", imagePath);
    }
    
    // ===== FIX 1: Hide everything if no image =====
    if (!hasValidImage) {
        console.log("DEBUG: No valid image for this question, hiding image section");
        
        // Hide entire image container
        if (imageContainer) {
            imageContainer.style.display = 'none';
        }
        
        // Also hide caption
        if (imageCaption) {
            imageCaption.style.display = 'none';
        }
        
        // Hide placeholder as well
        if (imagePlaceholder) {
            imagePlaceholder.style.display = 'none';
        }
        
        // Reset image
        if (questionImage) {
            questionImage.style.display = 'none';
            questionImage.src = '';
        }
        
        return; // Exit early since there's no image
    }
    
    // ===== Only reach here if there IS a valid image =====
    
    // Reset everything first
    if (questionImage) {
        questionImage.style.display = 'none';
        questionImage.src = '';
        questionImage.classList.remove('loaded');
    }
    
    if (imagePlaceholder) {
        imagePlaceholder.style.display = 'flex';
        // Reset to default placeholder
        imagePlaceholder.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            <p>Loading image...</p>
        `;
    }
    
    // Show the container
    if (imageContainer) {
        imageContainer.style.display = 'flex';
    }
    
    // ===== FIX 2: Remove the caption text =====
    if (imageCaption) {
        // Hide the caption completely since you want it removed
        imageCaption.style.display = 'none';
    }
    
    // Try to load the image
    const img = new Image();
    
    img.onload = function() {
        console.log("DEBUG: Image loaded successfully:", imagePath);
        if (questionImage) {
            questionImage.src = imagePath;
            questionImage.style.display = 'block';
            questionImage.classList.add('loaded');
            questionImage.alt = ''; // Remove alt text since we don't need it
            
            // Add animation
            questionImage.style.animation = 'fadeIn 0.5s ease';
        }
        
        if (imagePlaceholder) {
            imagePlaceholder.style.display = 'none';
        }
    };
    
    img.onerror = function() {
        // Image failed to load
        console.error("DEBUG: FAILED to load image:", imagePath);
        
        // Hide everything if image fails to load
        if (imageContainer) {
            imageContainer.style.display = 'none';
        }
        
        if (imagePlaceholder) {
            imagePlaceholder.style.display = 'none';
        }
        
        if (imageCaption) {
            imageCaption.style.display = 'none';
        }
    };
    
    // Start loading
    img.src = imagePath;
    
    // Set a timeout to handle slow loading
    setTimeout(() => {
        if (questionImage && !questionImage.classList.contains('loaded') && img.src) {
            if (imagePlaceholder) {
                imagePlaceholder.innerHTML = `
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Image loading slowly...</p>
                `;
                imagePlaceholder.style.display = 'flex';
            }
        }
    }, 2000);
}

// NEW FUNCTION: Get fallback image based on category (optional)
function getFallbackImage(categories) {
    if (!categories || categories.length === 0) {
        return '';
    }
    
    const categoryImages = {
        'road_signs': 'images/traffic_sign_generic.jpg',
        'road_markings': 'images/road_marking_generic.jpg',
        'vehicle_controls': 'images/vehicle_dashboard.jpg',
        'heavy_vehicle_specific': 'images/truck_generic.jpg',
        'pedestrians': 'images/pedestrian_crossing.jpg',
        'traffic_signals': 'images/traffic_light.jpg',
        'rules_of_the_road': 'images/road_rules.jpg',
        'safety': 'images/safety_gear.jpg',
        'freeway': 'images/freeway_sign.jpg',
        'general': 'images/question_mark.jpg'
    };
    
    // Find the first matching category
    for (const category of categories) {
        if (categoryImages[category]) {
            return categoryImages[category];
        }
    }
    
    return '';
}

function selectOption(optionIndex) {
    const currentIndex = appState.currentQuestionIndex;
    
    // Save answer
    appState.userAnswers[currentIndex] = optionIndex;
    
    // Update UI
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        if (index === optionIndex) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
    
    // Update sidebar
    updateQuestionSidebar();
    
    // ==== CHANGE: REMOVED AUTO-ADVANCE ====
    // Student must use Next/Previous buttons manually
    // Do NOT auto-advance to next question
}

/**
 * Navigate to next question
 */
function nextQuestion() {
    if (appState.currentQuestionIndex < appState.currentQuestions.length - 1) {
        displayQuestion(appState.currentQuestionIndex + 1);
    }
}

/**
 * Navigate to previous question
 */
function previousQuestion() {
    if (appState.currentQuestionIndex > 0) {
        displayQuestion(appState.currentQuestionIndex - 1);
    }
}

/**
 * Toggle mark for review
 */
function toggleMarkQuestion() {
    const currentIndex = appState.currentQuestionIndex;
    
    if (appState.markedQuestions.has(currentIndex)) {
        appState.markedQuestions.delete(currentIndex);
    } else {
        appState.markedQuestions.add(currentIndex);
    }
    
    updateMarkButton();
    updateQuestionSidebar();
}

/**
 * Update mark button state
 */
function updateMarkButton() {
    const currentIndex = appState.currentQuestionIndex;
    const isMarked = appState.markedQuestions.has(currentIndex);
    
    if (markBtn) {
        markBtn.classList.toggle('marked', isMarked);
        markBtn.innerHTML = isMarked 
            ? '<i class="fas fa-bookmark"></i> Remove Mark'
            : '<i class="far fa-bookmark"></i> Mark for Review';
    }
}

/**
 * Update question sidebar
 */
function updateQuestionSidebar() {
    if (!questionGrid) return;
    
    questionGrid.innerHTML = '';
    
    appState.currentQuestions.forEach((question, index) => {
        const button = document.createElement('button');
        button.className = 'question-number-btn';
        button.textContent = index + 1;
        
        // Set state classes
        if (index === appState.currentQuestionIndex) {
            button.classList.add('current');
        }
        
        if (appState.userAnswers[index] !== null) {
            button.classList.add('answered');
        }
        
        if (appState.markedQuestions.has(index)) {
            button.classList.add('marked');
        }
        
        // Add click event
        button.addEventListener('click', () => {
            displayQuestion(index);
            if (questionSidebar) questionSidebar.classList.remove('open');
        });
        
        questionGrid.appendChild(button);
    });
}

/**
 * Update test statistics
 */
function updateTestStats() {
    let correct = 0;
    let incorrect = 0;
    
    appState.currentQuestions.forEach((question, index) => {
        if (appState.userAnswers[index] !== null) {
            if (appState.userAnswers[index] === question.correctAnswer) {
                correct++;
            } else {
                incorrect++;
            }
        }
    });
    
    if (correctCountElement) correctCountElement.textContent = correct;
    if (incorrectCountElement) incorrectCountElement.textContent = incorrect;
}

/**
 * Start the test timer
 */
function startTimer() {
    // Initialize timeRemaining if not set
    if (!appState.timeRemaining || appState.timeRemaining <= 0) {
        appState.timeRemaining = testConfig.timeLimit * 60;
    }
    
    // Initialize the spectrum progress bar
    const spectrumProgress = document.getElementById('timer-spectrum-progress');
    if (spectrumProgress) {
        spectrumProgress.style.width = '0%'; // Start empty (100% time left)
    }
    
    // Initialize warning element
    const warningElement = document.getElementById('timer-warning');
    if (warningElement) {
        warningElement.style.display = 'none';
    }
    
    // Update timer display immediately
    updateTimerDisplayWithSpectrum();
    
    // Clear any existing timer
    if (appState.timerInterval) {
        clearInterval(appState.timerInterval);
    }
    
    // Start countdown timer
    appState.timerInterval = setInterval(updateTimerDisplay, 1000);
}

/**
 * Update timer display
 */
function updateTimerDisplay() {
    if (!timerElement) return;
    
    // Update the timer display with spectrum
    updateTimerDisplayWithSpectrum();
    
    // Decrease time remaining
    appState.timeRemaining--;
    
    // Check if time's up
    if (appState.timeRemaining <= 0) {
        clearInterval(appState.timerInterval);
        submitTest(); // Auto-submit when time runs out
    }
}

// ===== TEST SUBMISSION & RESULTS =====

/**
 * Calculate test results
 */
function calculateTestResults() {
    const results = {
        testNumber: appState.currentTestNumber,
        totalQuestions: appState.currentQuestions.length,
        correctAnswers: 0,
        incorrectAnswers: 0,
        skippedAnswers: 0,
        score: 0,
        passed: false,
        timeTaken: 0,
        averageTimePerQuestion: 0,
        accuracy: 0,
        questionDetails: []
    };
    
    // Calculate time taken
    const endTime = new Date();
    results.timeTaken = Math.floor((endTime - appState.testStartTime) / 1000);
    results.averageTimePerQuestion = results.totalQuestions > 0 
        ? Math.round(results.timeTaken / results.totalQuestions) 
        : 0;
    
    // Calculate answers
    appState.currentQuestions.forEach((question, index) => {
        const userAnswer = appState.userAnswers[index];
        const isCorrect = userAnswer === question.correctAnswer;
        const isSkipped = userAnswer === null;
        
        // Update counts
        if (isCorrect) {
            results.correctAnswers++;
        } else if (isSkipped) {
            results.skippedAnswers++;
        } else {
            results.incorrectAnswers++;
        }
        
        // Store question details
        results.questionDetails.push({
            question: question.text,
            options: question.options,
            correctAnswer: question.correctAnswer,
            userAnswer: userAnswer,
            isCorrect: isCorrect,
            isSkipped: isSkipped,
            category: question.category,
            image: question.image,
            source: question.source,
            note: question.note
        });
    });
    
    // Calculate score and accuracy
    results.score = calculatePercentage(results.correctAnswers, results.totalQuestions);
    results.accuracy = results.totalQuestions - results.skippedAnswers > 0
        ? calculatePercentage(results.correctAnswers, results.totalQuestions - results.skippedAnswers)
        : 0;
    results.passed = results.score >= 50; // 50% passing score
    
    return results;
}

/**
 * Update series progress with test results
 */
function updateSeriesProgress(results) {
    const testKey = `test${results.testNumber}`;
    
    appState.seriesProgress[testKey] = {
        completed: results.score >= 50,
        score: results.score,
        date: new Date().toISOString(),
        attempts: appState.seriesProgress[testKey]?.attempts || []
    };
    
    // Save progress
    saveProgress();
    
    // Update UI
    updateSeriesUI();
}

function submitTest() {
    // Stop timer
    if (appState.timerInterval) {
        clearInterval(appState.timerInterval);
        appState.timerInterval = null;
    }

     // Reset timer display
    const warningElement = document.getElementById('timer-warning');
    if (warningElement) {
        warningElement.style.display = 'none';
    }
    
    const results = calculateTestResults();
    appState.testResults = results;
    appState.testCompleted = true;
    
    // Save test attempt to history
    saveTestAttempt(
        appState.currentTestNumber,
        results.score,
        results.timeTaken,
        appState.userAnswers,
        appState.markedQuestions
    );
    
    // Update series progress
    updateSeriesProgress(results);
    
    // Display results
    showResultsScreen(results);
}

function showResultsScreen(results) {
    // Update test info
    if (resultsTestName) resultsTestName.textContent = `Test ${results.testNumber} Results`;
    if (completionDateElement) completionDateElement.textContent = formatDate(new Date());
    
    // Update score with color coding
    if (scorePercentElement) {
        scorePercentElement.textContent = `${results.score}%`;
        scorePercentElement.style.color = getScoreColor(results.score);
    }
    
    // Update circle progress
    if (circleProgress) {
        const circumference = 2 * Math.PI * 54;
        const offset = circumference - (results.score / 100) * circumference;
        circleProgress.style.strokeDashoffset = offset;
        circleProgress.style.stroke = getScoreColor(results.score);
    }
    
    // Update result counts
    if (resultCorrectElement) resultCorrectElement.textContent = results.correctAnswers;
    if (resultIncorrectElement) resultIncorrectElement.textContent = results.incorrectAnswers;
    if (resultSkippedElement) resultSkippedElement.textContent = results.skippedAnswers;
    if (resultTotalElement) resultTotalElement.textContent = results.totalQuestions;
    
    // Update pass/fail badge with color coding
    const badgeClass = getScoreBadgeClass(results.score);
    if (passFailBadge) {
        if (results.score >= 50) {
            passFailBadge.innerHTML = `
                <span class="badge ${badgeClass}">${results.score >= 75 ? 'DISTINCTION' : 'PASS'}</span>
                <p>${results.score >= 75 ? 'Excellent! You passed with distinction.' : 'Congratulations! You passed the test.'}</p>
            `;
        } else {
            const neededCorrect = Math.ceil(results.totalQuestions * 0.5);
            const neededMore = neededCorrect - results.correctAnswers;
            passFailBadge.innerHTML = `
                <span class="badge ${badgeClass}">FAIL</span>
                <p>You need <strong id="needed-score">${neededMore}</strong> more correct answers to pass (50% required).</p>
            `;
        }
    }
    
    // Update performance stats
    if (timeTakenElement) timeTakenElement.textContent = formatTime(results.timeTaken);
    if (averageTimeElement) averageTimeElement.textContent = `${results.averageTimePerQuestion}s`;
    if (accuracyRateElement) accuracyRateElement.textContent = `${results.accuracy}%`;
    
    // Calculate series progress
    let completedTests = 0;
    for (const test in appState.seriesProgress) {
        if (appState.seriesProgress[test].completed) {
            completedTests++;
        }
    }
    if (seriesProgressElement) seriesProgressElement.textContent = `${completedTests}/3`;
    
    // Show next test card if passed and not the last test
    if (nextTestCard) {
        if (results.score >= 50 && results.testNumber < 3) {
            nextTestCard.style.display = 'block';
            if (passedTestName) passedTestName.textContent = `Test ${results.testNumber}`;
        } else {
            nextTestCard.style.display = 'none';
        }
    }
    
    // Generate answers list with marked questions filter
    generateAnswersList(results);
    
    // Generate charts
    generateCategoryChart(results);
    generateComparisonChart();
    
    // Update "Move to Next Test" button
    updateMoveToNextTestButton(results);
    
    // Switch to results screen
    showResultsScreenView();
}

function updateMoveToNextTestButton(results) {
    if (!printResultsBtn) return;
    
    if (results.testNumber < 3) {
        // Test 1 or 2 - Show "Move to Next Test"
        printResultsBtn.innerHTML = '<i class="fas fa-arrow-right"></i> Move to Test ' + (results.testNumber + 1);
        printResultsBtn.className = 'action-btn tertiary';
        printResultsBtn.onclick = () => {
            startTest(results.testNumber + 1);
        };
        printResultsBtn.disabled = false;
    } else if (results.testNumber === 3) {
        // Test 3 - All tests completed
        printResultsBtn.innerHTML = '<i class="fas fa-check"></i> All Tests Complete';
        printResultsBtn.disabled = true;
        printResultsBtn.className = 'action-btn tertiary disabled';
        printResultsBtn.onclick = null;
        
        // Set a flag that all tests are complete
        appState.allTestsComplete = true;
        
        // Save the completed state
        saveProgress();
    } else {
        // Fallback - Show Print Results
        printResultsBtn.innerHTML = '<i class="fas fa-print"></i> Print Results';
        printResultsBtn.className = 'action-btn tertiary';
        printResultsBtn.onclick = () => window.print();
        printResultsBtn.disabled = false;
    }
}

function generateAnswersList(results) {
    if (!answersList) return;
    
    answersList.innerHTML = '';
    const searchInput = document.getElementById('search-answers');
    if (searchInput) searchInput.value = ''; // Clear search bar
    
    results.questionDetails.forEach((detail, index) => {
        const answerItem = document.createElement('div');
        const isMarked = appState.markedQuestions.has(index);
        
        // Determine status with dual labels
        let statusClass = '';
        let statusText = '';
        
        if (detail.isCorrect) {
            statusClass = 'correct';
            statusText = 'Correct';
        } else if (detail.isSkipped) {
            statusClass = 'skipped';
            statusText = 'Skipped';
        } else {
            statusClass = 'incorrect';
            statusText = 'Incorrect';
        }
        
        // Add marked class if marked
        if (isMarked) {
            statusClass += ' marked';
            statusText += ' (Marked)';
        }
        
        answerItem.className = `answer-review-item ${statusClass}`;
        answerItem.dataset.questionIndex = index;
        answerItem.dataset.questionText = detail.question.toLowerCase();
        answerItem.dataset.status = statusClass.replace('marked', '').trim();
        answerItem.dataset.marked = isMarked ? 'true' : 'false';
        
        let userAnswerText = detail.isSkipped 
            ? '<em>Not answered</em>'
            : `<strong>${String.fromCharCode(65 + detail.userAnswer)}</strong>. ${detail.options[detail.userAnswer]}`;
        
        let correctAnswerText = `<strong>${String.fromCharCode(65 + detail.correctAnswer)}</strong>. ${detail.options[detail.correctAnswer]}`;
        
        // Create dual status indicators
        const statusHTML = isMarked ? 
            `<div class="dual-status">
                <span class="review-status marked"><i class="fas fa-bookmark"></i> Marked</span>
                <span class="review-status ${detail.isCorrect ? 'correct' : detail.isSkipped ? 'skipped' : 'incorrect'}">
                    ${detail.isCorrect ? 'Correct' : detail.isSkipped ? 'Skipped' : 'Incorrect'}
                </span>
            </div>` :
            `<span class="review-status ${detail.isCorrect ? 'correct' : detail.isSkipped ? 'skipped' : 'incorrect'}">
                ${statusText}
            </span>`;
        
        answerItem.innerHTML = `
            <div class="review-question">
                <strong>Question ${index + 1}:</strong> ${detail.question}
            </div>
            <div class="review-answers">
                <div class="review-answer user">
                    <strong>Your Answer:</strong> ${userAnswerText}
                </div>
                <div class="review-answer correct">
                    <strong>Correct Answer:</strong> ${correctAnswerText}
                </div>
            </div>
            <div class="review-meta">
                ${statusHTML}
                <span class="review-category">${detail.category ? detail.category.join(', ') : 'General'}</span>
            </div>
            ${detail.note ? `<div class="review-note"><strong>Note:</strong> ${detail.note}</div>` : ''}
        `;
        
        answersList.appendChild(answerItem);
    });
}

function generateCategoryChart(results) {
    const categoryChart = document.getElementById('category-chart');
    if (!categoryChart) return;
    
    // Define the 3 exact categories with expected counts
    const categories = {
        'Road Rules': { total: 0, correct: 0 },
        'Road Signs/Markings': { total: 0, correct: 0},
        'Control Questions': { total: 0, correct: 0}
    };
    
    // Detailed tracking for debugging
    const questionMapping = {
        'Road Rules': [],
        'Road Signs/Markings': [],
        'Control Questions': [],
        'Unmapped': []
    };
    
    // Map questions to the 3 categories based on ACTUAL question categories
    results.questionDetails.forEach((detail, index) => {
        const categoryList = detail.category || ['general'];
        const categoriesLower = categoryList.map(cat => cat.toLowerCase());
        const questionNum = index + 1;
        
        // ===== CATEGORY MAPPING LOGIC =====
        
        // 1. ROAD RULES (28 questions)
        // Rules of the road, safety rules, vehicle operation rules
        if (categoriesLower.includes('rules_of_the_road') ||
            categoriesLower.includes('heavy_vehicle_specific') ||
            categoriesLower.includes('learner_driver') ||
            categoriesLower.includes('freeway') ||
            (categoriesLower.includes('safety') && 
             !categoriesLower.includes('road_signs') && 
             !categoriesLower.includes('road_markings'))) {
            
            categories['Road Rules'].total++;
            if (detail.isCorrect) categories['Road Rules'].correct++;
            questionMapping['Road Rules'].push({
                number: questionNum,
                categories: categoryList
            });
            return;
        }
        
        // 2. ROAD SIGNS/MARKINGS (28 questions)
        // All sign and marking related questions
        else if (categoriesLower.includes('road_signs') ||
                 categoriesLower.includes('road_markings') ||
                 categoriesLower.includes('traffic_signals') ||
                 (categoriesLower.includes('safety') && 
                  (categoriesLower.includes('road_signs') || 
                   categoriesLower.includes('road_markings')))) {
            
            categories['Road Signs/Markings'].total++;
            if (detail.isCorrect) categories['Road Signs/Markings'].correct++;
            questionMapping['Road Signs/Markings'].push({
                number: questionNum,
                categories: categoryList
            });
            return;
        }
        
        // 3. CONTROL QUESTIONS (8 questions)
        // Vehicle controls, pedals, gears, instruments
        else if (categoriesLower.includes('vehicle_controls') ||
                 categoriesLower.includes('general')) {
            
            categories['Control Questions'].total++;
            if (detail.isCorrect) categories['Control Questions'].correct++;
            questionMapping['Control Questions'].push({
                number: questionNum,
                categories: categoryList
            });
            return;
        }
        
        // 4. PEDESTRIAN questions go to ROAD RULES (they're part of road rules)
        else if (categoriesLower.includes('pedestrians')) {
            categories['Road Rules'].total++;
            if (detail.isCorrect) categories['Road Rules'].correct++;
            questionMapping['Road Rules'].push({
                number: questionNum,
                categories: categoryList
            });
            return;
        }
        
        // 5. DEFAULT: Based on question content analysis
        else {
            questionMapping['Unmapped'].push({
                number: questionNum,
                categories: categoryList,
                questionText: detail.question.substring(0, 100) + '...'
            });
            
            // Intelligent fallback based on question content
            const questionText = detail.question.toLowerCase();
            
            // Check for vehicle control keywords
            if (questionText.includes('gear') || 
                questionText.includes('clutch') || 
                questionText.includes('brake') ||
                questionText.includes('accelerator') ||
                questionText.includes('steering') ||
                questionText.includes('control') ||
                questionText.includes('pedal')) {
                
                categories['Control Questions'].total++;
                if (detail.isCorrect) categories['Control Questions'].correct++;
                return;
            }
            
            // Check for road sign/marking keywords
            else if (questionText.includes('sign') || 
                     questionText.includes('marking') ||
                     questionText.includes('traffic light') ||
                     questionText.includes('signal') ||
                     questionText.includes('lane') ||
                     questionText.includes('roadway')) {
                
                categories['Road Signs/Markings'].total++;
                if (detail.isCorrect) categories['Road Signs/Markings'].correct++;
                return;
            }
            
            // Default to Road Rules (most questions are rules)
            else {
                categories['Road Rules'].total++;
                if (detail.isCorrect) categories['Road Rules'].correct++;
            }
        }
    });
    
    // Log detailed mapping for debugging
    console.log('=== CATEGORY MAPPING DETAILS ===');
    console.log('Question Distribution:');
    for (const [category, questions] of Object.entries(questionMapping)) {
        console.log(`${category} (${questions.length} questions):`, 
            questions.map(q => q.number).join(', '));
        
        if (category === 'Unmapped' && questions.length > 0) {
            console.log('Unmapped questions details:', questions);
        }
    }
    
    console.log('\nFinal Counts:', {
        'Road Rules': `${categories['Road Rules'].total}/28`,
        'Road Signs/Markings': `${categories['Road Signs/Markings'].total}/28`,
        'Control Questions': `${categories['Control Questions'].total}/8`,
        'Total': categories['Road Rules'].total + 
                categories['Road Signs/Markings'].total + 
                categories['Control Questions'].total
    });
    
    // Create chart data
    const chartData = [];
    const colors = ['#3498db', '#2ecc71', '#9b59b6'];
    
    let colorIndex = 0;
    let totalQuestionsCounted = 0;
    
    // Prepare data for chart
    for (const [categoryName, data] of Object.entries(categories)) {
        const percentage = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
        const expected = data.expected;
        
        chartData.push({
            category: categoryName,
            correct: data.correct,
            total: data.total,
            percentage: percentage,
            color: colors[colorIndex % colors.length],
            expected: expected
        });
        
        totalQuestionsCounted += data.total;
        colorIndex++;
    }
    
    // Create pie chart HTML
    let chartHTML = '<div class="pie-chart-container">';
    chartHTML += '<h4><i class="fas fa-chart-pie"></i> Performance by Category</h4>';
    
    if (chartData.length > 0) {
        // Show validation status
        const isValid = totalQuestionsCounted === 64;
        const roadRulesValid = categories['Road Rules'].total === 28;
        const signsValid = categories['Road Signs/Markings'].total === 28;
        const controlsValid = categories['Control Questions'].total === 8;
        
        chartHTML += `<div class="validation-summary">`;
        chartHTML += `<p class="total-questions ${isValid ? 'success' : 'warning'}">`;
        chartHTML += `<i class="fas fa-${isValid ? 'check-circle' : 'exclamation-triangle'}"></i> `;
        chartHTML += `Total Questions: ${totalQuestionsCounted}/64`;
        //chartHTML += ` ${isValid ? '✓' : '✗'}`;
        chartHTML += `</p>`;
        
        if (!isValid) {
            chartHTML += `<div class="category-validation">`;
            chartHTML += `<div class="validation-item ${roadRulesValid ? 'valid' : 'invalid'}">`;
            chartHTML += `Road Rules: ${categories['Road Rules'].total}/28`;
            chartHTML += ` ${roadRulesValid ? '✓' : '✗'}`;
            chartHTML += `</div>`;
            
            chartHTML += `<div class="validation-item ${signsValid ? 'valid' : 'invalid'}">`;
            chartHTML += `Road Signs/Markings: ${categories['Road Signs/Markings'].total}/28`;
            chartHTML += ` ${signsValid ? '✓' : '✗'}`;
            chartHTML += `</div>`;
            
            chartHTML += `<div class="validation-item ${controlsValid ? 'valid' : 'invalid'}">`;
            chartHTML += `Control Questions: ${categories['Control Questions'].total}/8`;
            chartHTML += ` ${controlsValid ? '✓' : '✗'}`;
            chartHTML += `</div>`;
            chartHTML += `</div>`;
        }
        chartHTML += `</div>`;
        
        // Create pie chart visualization
        chartHTML += '<div class="pie-chart-wrapper">';
        chartHTML += '<div class="pie-chart-visual">';
        
        // Calculate pie chart segments
        let totalValue = Math.max(totalQuestionsCounted, 1);
        let cumulativePercent = 0;
        
        chartHTML += '<svg width="200" height="200" viewBox="0 0 200 200">';
        
        chartData.forEach((item) => {
            const percent = (item.total / totalValue) * 100;
            const degrees = (percent / 100) * 360;
            
            const x1 = 100 + 80 * Math.cos((cumulativePercent * Math.PI) / 180);
            const y1 = 100 + 80 * Math.sin((cumulativePercent * Math.PI) / 180);
            
            cumulativePercent += degrees;
            
            const x2 = 100 + 80 * Math.cos((cumulativePercent * Math.PI) / 180);
            const y2 = 100 + 80 * Math.sin((cumulativePercent * Math.PI) / 180);
            
            const largeArc = degrees > 180 ? 1 : 0;
            const opacity = item.total > 0 ? 0.8 : 0.3;
            
            chartHTML += `
                <path d="M100,100 L${x1},${y1} A80,80 0 ${largeArc},1 ${x2},${y2} Z" 
                      fill="${item.color}" opacity="${opacity}"
                      stroke="white" stroke-width="2">
                    <title>${item.category}: ${item.correct}/${item.total} correct (${item.percentage}%)</title>
                </path>
            `;
        });
        
        chartHTML += '<circle cx="100" cy="100" r="50" fill="white"></circle>';
        chartHTML += '</svg>';
        
        chartHTML += '</div>'; // Close pie-chart-visual
        
        // Add legend with status indicators
        chartHTML += '<div class="pie-chart-legend">';
        chartData.forEach(item => {
            const isValidCount = item.total === item.expected;
            const statusIcon = isValidCount ? '✓' : '✗';
            const statusClass = isValidCount ? 'valid' : 'invalid';
            
            chartHTML += `
                <div class="pie-legend-item ${statusClass}">
                    <span class="legend-color" style="background-color: ${item.color}"></span>
                    <span class="legend-text">
                        <strong>${item.category}</strong>
                        <small>
                            ${item.correct}/${item.total} correct (${item.percentage}%) 
                            <span class="expected-count">${statusIcon}</span>
                        </small>
                    </span>
                </div>
            `;
        });
        chartHTML += '</div>';
        
        chartHTML += '</div>'; // Close pie-chart-wrapper
        
        // Add mapping details (collapsible for debugging)
        chartHTML += `
            <details class="mapping-details">
                <summary><i class="fas fa-info-circle"></i> Show Category Mapping Details</summary>
                <div class="mapping-content">
                    <h5>Question Distribution:</h5>
                    <div class="mapping-list">
                        ${Object.entries(questionMapping)
                            .filter(([cat, questions]) => questions.length > 0 && cat !== 'Unmapped')
                            .map(([cat, questions]) => `
                                <div class="mapping-item">
                                    <strong>${cat} (${questions.length}):</strong>
                                    <span>${questions.map(q => q.number).join(', ')}</span>
                                </div>
                            `).join('')}
                    </div>
                </div>
            </details>
        `;
        
    } else {
        chartHTML += `
            <div class="chart-placeholder">
                <i class="fas fa-chart-pie"></i>
                <p>No category data available</p>
                <small>Category performance will be shown here</small>
            </div>
        `;
    }
    
    chartHTML += '</div>';
    categoryChart.innerHTML = chartHTML;
}
function generateComparisonChart() {
    const comparisonChart = document.getElementById('comparison-chart');
    if (!comparisonChart) return;
    
    // Determine current attempt number (highest number of attempts across any test)
    let currentAttemptNumber = 0;
    for (let testNum = 1; testNum <= 3; testNum++) {
        const testKey = `test${testNum}`;
        const testData = appState.seriesProgress[testKey];
        if (testData && testData.attempts && testData.attempts.length > 0) {
            currentAttemptNumber = Math.max(currentAttemptNumber, testData.attempts.length);
        }
    }
    
    if (currentAttemptNumber === 0) {
        comparisonChart.innerHTML = `
            <div class="chart-placeholder">
                <i class="fas fa-chart-bar"></i>
                <p>No test attempts to compare yet</p>
                <small>Complete at least one test to see comparison</small>
            </div>
        `;
        return;
    }
    
    // Get scores for the current attempt only
    const currentAttemptScores = {
        test1: null,
        test2: null,
        test3: null
    };
    
    let completedInCurrentAttempt = 0;
    let totalScoreCurrentAttempt = 0;
    
    for (let testNum = 1; testNum <= 3; testNum++) {
        const testKey = `test${testNum}`;
        const testData = appState.seriesProgress[testKey];
        
        if (testData && testData.attempts && testData.attempts.length >= currentAttemptNumber) {
            // This test has been taken in the current attempt
            const attempt = testData.attempts[currentAttemptNumber - 1];
            currentAttemptScores[testKey] = attempt.score;
            completedInCurrentAttempt++;
            totalScoreCurrentAttempt += attempt.score;
        }
    }
    
    // Create comparison chart for current attempt only
    let chartHTML = '<div class="comparison-chart-container">';
    chartHTML += `<h4>Attempt ${currentAttemptNumber} Comparison</h4>`;
    chartHTML += '<p class="chart-subtitle">Current attempt scores across all tests</p>';
    
    // Find maximum score for scaling
    const scoresArray = Object.values(currentAttemptScores).filter(s => s !== null);
    const maxScore = scoresArray.length > 0 ? Math.max(...scoresArray, 100) : 100;
    
    const colors = {
        test1: '#3498db', // Blue
        test2: '#2ecc71', // Green
        test3: '#9b59b6'  // Purple
    };
    
    chartHTML += '<div class="bar-chart-wrapper current-attempt">';
    
    // Single attempt group
    chartHTML += `
        <div class="attempt-group">
            <div class="attempt-label">Attempt ${currentAttemptNumber}</div>
            <div class="bars-container">
    `;
    
    // Create bars for each test
    for (let testNum = 1; testNum <= 3; testNum++) {
        const testKey = `test${testNum}`;
        const score = currentAttemptScores[testKey];
        
        if (score !== null) {
            const barHeight = (score / maxScore) * 180; // Scale to 180px max height
            const color = colors[testKey];
            const scoreClass = getScoreBadgeClass(score);
            
            chartHTML += `
                <div class="bar-item">
                    <div class="bar-wrapper">
                        <div class="bar" style="height: ${barHeight}px; background-color: ${color};">
                            <div class="bar-value">${score}%</div>
                        </div>
                    </div>
                    <div class="bar-label">
                        Test ${testNum}
                        <div class="bar-score ${scoreClass}">${score}%</div>
                    </div>
                </div>
            `;
        } else {
            // Test not taken in current attempt
            chartHTML += `
                <div class="bar-item">
                    <div class="bar-wrapper">
                        <div class="bar empty" style="height: 10px;">
                            <div class="bar-value">--</div>
                        </div>
                    </div>
                    <div class="bar-label">
                        Test ${testNum}
                        <div class="bar-score">Not taken</div>
                    </div>
                </div>
            `;
        }
    }
    
    chartHTML += `
            </div>
        </div>
    `;
    
    chartHTML += '</div>'; // Close bar-chart-wrapper
    
    // Add attempt info
    chartHTML += '<div class="attempt-info">';
    
    if (completedInCurrentAttempt === 3) {
        const avgScore = Math.round(totalScoreCurrentAttempt / 3);
        chartHTML += `<div class="info-item success"><i class="fas fa-check-circle"></i> All 3 tests completed in this attempt! Average score: ${avgScore}%</div>`;
    } else if (completedInCurrentAttempt > 0) {
        const avgScore = completedInCurrentAttempt > 0 ? Math.round(totalScoreCurrentAttempt / completedInCurrentAttempt) : 0;
        chartHTML += `<div class="info-item"><i class="fas fa-clipboard-list"></i> ${completedInCurrentAttempt} of 3 tests completed in attempt ${currentAttemptNumber}. Average: ${avgScore}%</div>`;
    } else {
        chartHTML += `<div class="info-item"><i class="fas fa-info-circle"></i> No tests completed in this attempt yet</div>`;
    }
    
    chartHTML += '</div>';
    
    // Add legend
    chartHTML += '<div class="bar-chart-legend">';
    chartHTML += '<div class="legend-title">Test Colors:</div>';
    for (let testNum = 1; testNum <= 3; testNum++) {
        const color = colors[`test${testNum}`];
        chartHTML += `
            <div class="legend-item">
                <span class="legend-color" style="background-color: ${color}"></span>
                <span>Test ${testNum}</span>
            </div>
        `;
    }
    chartHTML += '</div>';
    
    chartHTML += '</div>';
    comparisonChart.innerHTML = chartHTML;
}

// ===== SEARCH FUNCTIONALITY =====

function searchAnswers() {
    const searchInput = document.getElementById('search-answers');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    const items = document.querySelectorAll('.answer-review-item');
    const filterBtn = document.querySelector('.filter-btn.active');
    const currentFilter = filterBtn ? filterBtn.dataset.filter : 'all';
    
    let visibleCount = 0;
    
    items.forEach(item => {
        const questionText = item.dataset.questionText || '';
        const isMarked = item.dataset.marked === 'true';
        const status = item.dataset.status; // 'correct', 'incorrect', or 'skipped'
        
        // Apply filter first
        let passesFilter = false;
        switch(currentFilter) {
            case 'all':
                passesFilter = true;
                break;
            case 'correct':
                passesFilter = status === 'correct';
                break;
            case 'incorrect':
                passesFilter = status === 'incorrect';
                break;
            case 'marked':
                passesFilter = isMarked;
                break;
            default:
                passesFilter = true;
        }
        
        // Then apply search
        const passesSearch = searchTerm === '' || questionText.includes(searchTerm);
        
        const shouldShow = passesFilter && passesSearch;
        item.style.display = shouldShow ? 'block' : 'none';
        
        if (shouldShow) visibleCount++;
    });
    
    // Show message if no results
    const noResultsMsg = document.getElementById('no-results-message');
    if (visibleCount === 0) {
        if (!noResultsMsg) {
            const msg = document.createElement('div');
            msg.id = 'no-results-message';
            msg.className = 'no-results';
            msg.innerHTML = `<p><i class="fas fa-search"></i> No questions found matching your search/filter criteria.</p>`;
            if (answersList) answersList.appendChild(msg);
        }
    } else if (noResultsMsg) {
        noResultsMsg.remove();
    }
}

// ===== SCREEN NAVIGATION =====

/**
 * Show test series selection screen
 */
function showTestSeriesScreen() {
    if (testSeriesScreen) testSeriesScreen.style.display = 'block';
    if (testScreen) testScreen.style.display = 'none';
    if (resultsScreen) resultsScreen.style.display = 'none';
    
    // Update configuration from UI
    updateConfigFromUI();
    
    // Update series UI
    updateSeriesUI();
}

/**
 * Show test screen
 */
function showTestScreen() {
    if (testSeriesScreen) testSeriesScreen.style.display = 'none';
    if (testScreen) testScreen.style.display = 'block';
    if (resultsScreen) resultsScreen.style.display = 'none';
    
    // Close sidebar on mobile
    if (window.innerWidth < 768 && questionSidebar) {
        questionSidebar.classList.remove('open');
    }
}

/**
 * Show results screen
 */
function showResultsScreenView() {
    if (testSeriesScreen) testSeriesScreen.style.display = 'none';
    if (testScreen) testScreen.style.display = 'none';
    if (resultsScreen) resultsScreen.style.display = 'block';
}

/**
 * Update configuration from UI
 */
function updateConfigFromUI() {
    if (timeLimitSelect) testConfig.timeLimit = parseInt(timeLimitSelect.value) || 60;
    testConfig.questionOrder = getSelectedRadioValue('question-order') || 'sequential';
}

// ===== EVENT LISTENERS =====

function initEventListeners() {
    // Test series buttons
    if (startTest1Btn) startTest1Btn.addEventListener('click', () => startTest(1));
    if (startTest2Btn) startTest2Btn.addEventListener('click', () => startTest(2));
    if (startTest3Btn) startTest3Btn.addEventListener('click', () => startTest(3));
    
    // Configuration changes
    if (timeLimitSelect) {
        timeLimitSelect.addEventListener('change', () => {
            testConfig.timeLimit = parseInt(timeLimitSelect.value) || 60;
        });
    }
    
    if (questionOrderRadios.length > 0) {
        questionOrderRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                if (!radio.disabled) {
                    testConfig.questionOrder = getSelectedRadioValue('question-order') || 'sequential';
                }
            });
        });
    }
    
    // Reset progress
    if (resetProgressBtn) resetProgressBtn.addEventListener('click', resetAllProgress);
    
    // Test screen navigation
    if (backToSeriesBtn) backToSeriesBtn.addEventListener('click', showTestSeriesScreen);
    if (prevBtn) prevBtn.addEventListener('click', previousQuestion);
    if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
    if (markBtn) markBtn.addEventListener('click', toggleMarkQuestion);
    if (submitTestBtn) submitTestBtn.addEventListener('click', submitTest);
    if (closeFeedbackBtn) closeFeedbackBtn.addEventListener('click', () => {
        if (answerFeedback) answerFeedback.style.display = 'none';
    });
    
    // Sidebar toggle
    if (toggleSidebarBtn) {
        toggleSidebarBtn.addEventListener('click', () => {
            if (questionSidebar) questionSidebar.classList.toggle('open');
            const icon = toggleSidebarBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-chevron-right');
                icon.classList.toggle('fa-chevron-left');
            }
        });
    }
    
    // Results screen navigation
    if (startNextTestBtn) {
        startNextTestBtn.addEventListener('click', () => {
            const nextTest = appState.currentTestNumber + 1;
            if (nextTest <= 3) {
                startTest(nextTest);
            }
        });
    }
    
    if (reviewResultsBtn) {
        reviewResultsBtn.addEventListener('click', () => {
            if (tabButtons.length > 0) {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                const reviewTab = document.querySelector('[data-tab="review"]');
                if (reviewTab) reviewTab.classList.add('active');
            }
            
            if (tabContents.length > 0) {
                tabContents.forEach(content => content.classList.remove('active'));
                const reviewTabContent = document.getElementById('review-tab');
                if (reviewTabContent) reviewTabContent.classList.add('active');
            }
        });
    }
    
    if (retakeTestBtn) retakeTestBtn.addEventListener('click', () => startTest(appState.currentTestNumber));
    if (backToSeriesBtn2) backToSeriesBtn2.addEventListener('click', showTestSeriesScreen);
    
    // Results tabs
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.dataset.tab;
                
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === `${tabId}-tab`) {
                        content.classList.add('active');
                    }
                });
            });
        });
    }
    
    // Filter buttons
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                searchAnswers(); // Re-apply search with new filter
            });
        });
    }
    
    // Search answers - real-time filtering
    if (searchAnswersInput) {
        searchAnswersInput.addEventListener('input', searchAnswers);
    }
    
    // Add history page link to header
    addHistoryPageLink();
}


function addHistoryPageLink() {
    const headerInfo = document.querySelector('.header-info');
    if (headerInfo) {
        // Check if link already exists
        if (!document.querySelector('.history-link')) {
            const historyLink = document.createElement('div');
            historyLink.className = 'info-item history-link';
            historyLink.style.cursor = 'pointer';
            historyLink.innerHTML = `
                <i class="fas fa-history"></i>
                <span>View History</span>
            `;
            historyLink.addEventListener('click', () => {
                window.location.href = 'history.html';
            });
            headerInfo.appendChild(historyLink);
        }
    }
}

/**
 * Handle keyboard shortcuts
 */
function handleKeyboardShortcuts(e) {
    // Only handle shortcuts when test screen is active
    if (testScreen && testScreen.style.display !== 'block') return;
    
    switch(e.key) {
        case 'ArrowLeft':
            if (prevBtn && !prevBtn.disabled) previousQuestion();
            break;
        case 'ArrowRight':
            if (nextBtn && !nextBtn.disabled) nextQuestion();
            break;
        case '1':
        case '2':
        case '3':
        case '4':
            // Select option 1, 2, 3, or 4
            const optionIndex = parseInt(e.key) - 1;
            if (optionIndex >= 0 && optionIndex < 4) {
                selectOption(optionIndex);
            }
            break;
        case 'm':
        case 'M':
            if (markBtn) toggleMarkQuestion();
            break;
        case 'Enter':
            if (e.ctrlKey && submitTestBtn) {
                submitTest();
            }
            break;
        case 'Escape':
            if (answerFeedback && answerFeedback.style.display === 'block') {
                answerFeedback.style.display = 'none';
            }
            break;
    }
}
// INITIALIZATION ==============
function init() {
    console.log('Initializing HMV Test Series Application...');
    
    // Check if questions are loaded
    if (!window.drivingQuestions || !drivingQuestions.questions) {
        console.error('Questions data not loaded!');
        alert('Error: Question database not loaded. Please check questions.js file.');
        return;
    }
    
    // Check login status - PRIORITIZE localStorage over sessionStorage
    appState.currentUser = localStorage.getItem('hmv_current_user') || sessionStorage.getItem('hmv_user');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (!appState.currentUser) {
        // User is NOT logged in
        console.log('No user logged in');
        
        if (currentPage === 'index.html') {
            const users = JSON.parse(localStorage.getItem('hmv_users') || '{}');
            const hasUsers = Object.keys(users.users || users).length > 0;
            
            if (hasUsers) {
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 100);
            } else {
                setTimeout(() => {
                    window.location.href = 'register.html';
                }, 100);
            }
        }
    } else {
        // User IS logged in - Load THEIR progress
        console.log('User logged in:', appState.currentUser);
        
        // Load user-specific progress
        loadProgress();
        
        // Check if all tests are completed
        const progress = appState.seriesProgress;
        const allCompleted = progress.test1.completed && progress.test2.completed && progress.test3.completed;
        if (allCompleted) {
            appState.allTestsComplete = true;
        }
        
        // If on login/register pages while logged in, redirect to index
        if (currentPage === 'login.html' || currentPage === 'register.html') {
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 100);
        }
    }
    
    // Initialize configuration from UI
    updateConfigFromUI();
    
    // Initialize event listeners
    initEventListeners();
    
    // Update series UI
    updateSeriesUI();
    
    // Show test series screen by default (if on index.html)
    if (currentPage === 'index.html') {
        showTestSeriesScreen();
    }
    
    console.log('Application initialized successfully');
    console.log('Initial configuration:', testConfig);
    console.log('Current user:', appState.currentUser);
    console.log('Current page:', currentPage);
    console.log('All tests complete:', appState.allTestsComplete);
    
    // Add keyboard shortcuts listener
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

/**
 * Debug function to analyze question categories
 */
function analyzeQuestionCategories() {
    console.log("=== ANALYZING QUESTION CATEGORIES ===");
    
    for (let testNum = 1; testNum <= 3; testNum++) {
        const testKey = `test${testNum}`;
        const questions = drivingQuestions.questions[testKey];
        
        if (!questions) continue;
        
        console.log(`\n=== Test ${testNum} (${questions.length} questions) ===`);
        
        const categoryCounts = {};
        
        questions.forEach((question, index) => {
            const categories = question.category || ['General'];
            categories.forEach(cat => {
                categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
            });
            
            // Log question details for analysis
            console.log(`Q${index + 1}: ${question.text.substring(0, 50)}...`);
            console.log(`  Categories: ${categories.join(', ')}`);
        });
        
        console.log("\nCategory Breakdown:");
        for (const [cat, count] of Object.entries(categoryCounts)) {
            console.log(`  ${cat}: ${count} questions`);
        }
        
        const total = Object.values(categoryCounts).reduce((a, b) => a + b, 0);
        console.log(`Total categorized questions: ${total}`);
    }
}

// Call this in your init() function to see the actual categories
// analyzeQuestionCategories();

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Export for debugging
if (typeof window !== 'undefined') {
    window.appState = appState;
    window.testConfig = testConfig;
    window.drivingQuestions = drivingQuestions;
    window.startTest = startTest;
    window.showTestSeriesScreen = showTestSeriesScreen;
    window.submitTest = submitTest;
}


// Add logout button functionality
document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('hmv_current_user');
            localStorage.removeItem('hmv_user_data');
            sessionStorage.removeItem('hmv_user');
            window.location.href = 'login.html';
        });
    }
});