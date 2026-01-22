// app.js - Complete Professional Driving Test with Sequential System
// Students must complete Test 1 → Test 2 → Test 3 in order
// Get current user
function getCurrentUser() {
    const username = localStorage.getItem('hmv_current_user');
    if (!username) return null;
    
    const userDataString = localStorage.getItem('hmv_user_data');
    if (userDataString) {
        return JSON.parse(userDataString);
    }
    return null;
}

// Save test progress
function saveTestProgress(testNumber, score, timeTaken, answers) {
    const user = getCurrentUser();
    if (!user) {
        alert('You must be logged in to save progress.');
        return false;
    }
    
    // Update user progress
    user.progress[`test${testNumber}`] = {
        completed: true,
        score: score,
        date: new Date().toISOString(),
        time_taken: timeTaken,
        answers: answers
    };
    
    // Save to localStorage
    localStorage.setItem('hmv_user_data', JSON.stringify(user));
    
    // Also save to auth.js if available
    if (window.updateTestProgress && window.getCurrentUser) {
        const username = window.getCurrentUser();
        if (username) {
            window.updateTestProgress(username, testNumber, score, timeTaken, answers);
        }
    }
    
    console.log('Progress saved for test', testNumber, user.progress[`test${testNumber}`]);
    return true;
}

// Update test buttons to save progress
document.addEventListener('DOMContentLoaded', function() {
    // When test buttons are clicked
    document.getElementById('start-test1')?.addEventListener('click', function() {
        localStorage.setItem('current_test', '1');
    });
    
    document.getElementById('start-test2')?.addEventListener('click', function() {
        localStorage.setItem('current_test', '2');
    });
    
    document.getElementById('start-test3')?.addEventListener('click', function() {
        localStorage.setItem('current_test', '3');
    });
    
    // Add logout button if needed
    addLogoutButton();
});

function addLogoutButton() {
    // Add logout button to header
    const header = document.querySelector('.header-info');
    if (header) {
        const logoutBtn = document.createElement('div');
        logoutBtn.className = 'info-item';
        logoutBtn.style.cursor = 'pointer';
        logoutBtn.innerHTML = `
            <i class="fas fa-sign-out-alt"></i>
            <span>Logout</span>
        `;
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('hmv_current_user');
            localStorage.removeItem('hmv_user_data');
            sessionStorage.removeItem('hmv_user');
            window.location.href = 'login.html';
        });
        header.appendChild(logoutBtn);
    }
}

// ===== APPLICATION STATE =====
let appState = {
    currentTest: null,           // 'test1', 'test2', or 'test3'
    currentTestNumber: 1,        // 1, 2, or 3
    currentQuestions: [],        // Questions for current test
    currentQuestionIndex: 0,
    userAnswers: [],
    markedQuestions: new Set(),
    testStartTime: null,
    timeRemaining: 0,
    timerInterval: null,
    testCompleted: false,
    testResults: null,
    seriesProgress: {
        test1: { completed: false, score: 0, date: null },
        test2: { completed: false, score: 0, date: null },
        test3: { completed: false, score: 0, date: null }
    }
};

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
const showAnswersRadios = document.querySelectorAll('input[name="show-answers"]');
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

// ===== TEST CONFIGURATION =====
const testConfig = {
    timeLimit: 60,          // minutes
    questionOrder: 'random', // 'random' or 'sequential'
    showAnswers: 'after'    // 'after' or 'end'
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
 * Format date for display
 */
function formatDate(date) {
    return date.toLocaleDateString('en-ZA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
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
 * Save progress to localStorage
 */
function saveProgress() {
    const progress = {
        seriesProgress: appState.seriesProgress,
        lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('hmvTestSeriesProgress', JSON.stringify(progress));
    console.log('Progress saved to localStorage');
}

/**
 * Load progress from localStorage
 */
function loadProgress() {
    try {
        const saved = localStorage.getItem('hmvTestSeriesProgress');
        if (saved) {
            const progress = JSON.parse(saved);
            appState.seriesProgress = progress.seriesProgress || appState.seriesProgress;
            console.log('Progress loaded from localStorage');
            return true;
        }
    } catch (error) {
        console.error('Error loading progress:', error);
    }
    return false;
}

/**
 * Reset all progress
 */
function resetAllProgress() {
    if (confirm('Are you sure you want to reset all progress? This will clear all test results and start from Test 1 again.')) {
        appState.seriesProgress = {
            test1: { completed: false, score: 0, date: null },
            test2: { completed: false, score: 0, date: null },
            test3: { completed: false, score: 0, date: null }
        };
        localStorage.removeItem('hmvTestSeriesProgress');
        updateSeriesUI();
        alert('All progress has been reset. You can now start from Test 1 again.');
    }
}

// ===== SERIES PROGRESS MANAGEMENT =====

/**
 * Update the series UI based on progress
 */
function updateSeriesUI() {
    const progress = appState.seriesProgress;
    
    // Update Test 1 Card
    if (progress.test1.completed) {
        test1Card.classList.remove('current');
        test1Card.classList.add('completed');
        test1Score.innerHTML = `<i class="fas fa-trophy"></i><span>Score: ${progress.test1.score}%</span>`;
        startTest1Btn.innerHTML = '<i class="fas fa-redo"></i> Retake Test 1';
        stepStatus1.textContent = 'Completed';
        stepScore1.textContent = `Score: ${progress.test1.score}%`;
        progressStep1.classList.remove('current');
        progressStep1.classList.add('completed');
        connector12.classList.add('active');
    } else {
        test1Card.classList.add('current');
        test1Card.classList.remove('completed');
        test1Score.innerHTML = '<i class="fas fa-play-circle"></i><span>Ready to start</span>';
        startTest1Btn.innerHTML = '<i class="fas fa-play-circle"></i> Start Test 1';
        stepStatus1.textContent = 'Ready to start';
        stepScore1.textContent = 'Score: --';
        progressStep1.classList.add('current');
        progressStep1.classList.remove('completed');
        connector12.classList.remove('active');
    }
    
    // Update Test 2 Card
    if (progress.test1.completed) {
        test2Card.classList.remove('locked');
        test2Card.classList.add('current');
        startTest2Btn.disabled = false;
        
        if (progress.test2.completed) {
            test2Card.classList.remove('current');
            test2Card.classList.add('completed');
            test2Score.innerHTML = `<i class="fas fa-trophy"></i><span>Score: ${progress.test2.score}%</span>`;
            startTest2Btn.innerHTML = '<i class="fas fa-redo"></i> Retake Test 2';
            stepStatus2.textContent = 'Completed';
            stepScore2.textContent = `Score: ${progress.test2.score}%`;
            progressStep2.classList.remove('current', 'locked');
            progressStep2.classList.add('completed');
            connector23.classList.add('active');
        } else {
            test2Card.classList.add('current');
            test2Card.classList.remove('completed');
            test2Score.innerHTML = '<i class="fas fa-play-circle"></i><span>Ready to start</span>';
            startTest2Btn.innerHTML = '<i class="fas fa-play-circle"></i> Start Test 2';
            stepStatus2.textContent = 'Ready to start';
            stepScore2.textContent = 'Score: --';
            progressStep2.classList.remove('locked', 'completed');
            progressStep2.classList.add('current');
            connector23.classList.remove('active');
        }
    } else {
        test2Card.classList.remove('current', 'completed');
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
    
    // Update Test 3 Card
    if (progress.test2.completed) {
        test3Card.classList.remove('locked');
        test3Card.classList.add('current');
        startTest3Btn.disabled = false;
        
        if (progress.test3.completed) {
            test3Card.classList.remove('current');
            test3Card.classList.add('completed');
            test3Score.innerHTML = `<i class="fas fa-trophy"></i><span>Score: ${progress.test3.score}%</span>`;
            startTest3Btn.innerHTML = '<i class="fas fa-redo"></i> Retake Test 3';
            stepStatus3.textContent = 'Completed';
            stepScore3.textContent = `Score: ${progress.test3.score}%`;
            progressStep3.classList.remove('current', 'locked');
            progressStep3.classList.add('completed');
        } else {
            test3Card.classList.add('current');
            test3Card.classList.remove('completed');
            test3Score.innerHTML = '<i class="fas fa-play-circle"></i><span>Ready to start</span>';
            startTest3Btn.innerHTML = '<i class="fas fa-play-circle"></i> Start Test 3';
            stepStatus3.textContent = 'Ready to start';
            stepScore3.textContent = 'Score: --';
            progressStep3.classList.remove('locked', 'completed');
            progressStep3.classList.add('current');
        }
    } else {
        test3Card.classList.remove('current', 'completed');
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
function updateOverallStats() {
    const progress = appState.seriesProgress;
    let completed = 0;
    let totalScore = 0;
    let lastDate = null;
    
    // Calculate completed tests and total score
    for (const test in progress) {
        if (progress[test].completed) {
            completed++;
            totalScore += progress[test].score;
            
            // Find the most recent date
            if (progress[test].date) {
                const testDate = new Date(progress[test].date);
                if (!lastDate || testDate > lastDate) {
                    lastDate = testDate;
                }
            }
        }
    }
    
    // Update UI
    completedCount.textContent = completed;
    const avgScore = completed > 0 ? Math.round(totalScore / completed) : 0;
    averageScore.textContent = `${avgScore}%`;
    lastAttempt.textContent = lastDate ? formatDate(lastDate) : '--';
}

// ===== TEST INITIALIZATION =====

/**
 * Start a specific test in the series
 */
function startTest(testNumber) {
    // Reset test state
    resetTestState();
    
    // Set current test
    appState.currentTest = `test${testNumber}`;
    appState.currentTestNumber = testNumber;
    
    // Get questions for this specific test
    const testKey = `test${testNumber}`;
    let questions = drivingQuestions.questions[testKey];
    
    if (!questions || questions.length === 0) {
        alert(`Test ${testNumber} questions are not available. Please check the question database.`);
        return;
    }
    
    // Apply question ordering
    if (testConfig.questionOrder === 'random') {
        questions = shuffleArray([...questions]);
    }
    // If sequential, keep original order
    
    // Update state
    appState.currentQuestions = questions;
    appState.userAnswers = new Array(questions.length).fill(null);
    appState.markedQuestions.clear();
    appState.currentQuestionIndex = 0;
    appState.testStartTime = new Date();
    appState.timeRemaining = testConfig.timeLimit * 60; // Convert to seconds
    appState.testCompleted = false;
    appState.testResults = null;
    
    // Update UI
    currentTestTitle.textContent = `HMV Test ${testNumber}`;
    testSubtitle.textContent = `Official Test Paper ${testNumber}`;
    testIndicator.textContent = `Test ${testNumber}`;
    totalQuestionsElement.textContent = questions.length;
    
    // Switch to test screen
    showTestScreen();
    
    // Start timer if time limit is set
    if (testConfig.timeLimit > 0) {
        startTimer();
    } else {
        timerElement.textContent = "No time limit";
    }
    
    // Display first question
    displayQuestion(0);
    updateQuestionSidebar();
}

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
}

// ===== TEST SCREEN FUNCTIONS =====

/**
 * Display a question
 */
function displayQuestion(index) {
    if (index < 0 || index >= appState.currentQuestions.length) return;
    
    const question = appState.currentQuestions[index];
    appState.currentQuestionIndex = index;
    
    // Update question number and text
    questionNumberElement.textContent = index + 1;
    questionTextElement.textContent = question.text;
    
    // Update progress
    const progress = ((index + 1) / appState.currentQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Question ${index + 1} of ${appState.currentQuestions.length}`;
    
    // Update navigation buttons
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === appState.currentQuestions.length - 1;
    
    // Update mark button
    updateMarkButton();
    
    // Clear options container
    optionsContainer.innerHTML = '';
    
    // Create options
    question.options.forEach((option, optionIndex) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        
        // Check if this option is selected
        if (appState.userAnswers[index] === optionIndex) {
            optionElement.classList.add('selected');
        }
        
        // Create option content
        optionElement.innerHTML = `
            <div class="option-letter">${String.fromCharCode(65 + optionIndex)}</div>
            <div class="option-text">${option}</div>
        `;
        
        // Add click event
        optionElement.addEventListener('click', () => selectOption(optionIndex));
        
        optionsContainer.appendChild(optionElement);
    });
    
    // Update image
    updateQuestionImage(question);
    
    // Update sidebar
    updateQuestionSidebar();
    
    // Hide feedback if showing
    answerFeedback.style.display = 'none';
    
    // Update stats
    updateTestStats();
}

/**
 * Update question image
 */
function updateQuestionImage(question) {
    // Reset image
    questionImage.style.display = 'none';
    questionImage.src = '';
    imagePlaceholder.style.display = 'flex';
    
    // Show placeholder with image info
    if (question.image && question.image !== 'null') {
        imagePlaceholder.innerHTML = `
            <div>
                <i class="fas fa-image"></i>
                <p>Image: ${question.image}</p>
                <small>(Actual road sign image would appear here)</small>
            </div>
        `;
        
        // In production, you would load the actual image:
        // questionImage.src = `images/${question.image}`;
        // questionImage.style.display = 'block';
        // imagePlaceholder.style.display = 'none';
    } else {
        imagePlaceholder.innerHTML = `
            <div>
                <i class="fas fa-image"></i>
                <p>No image for this question</p>
            </div>
        `;
    }
    
    // Update caption
    captionText.textContent = question.category ? question.category.join(', ') : 'General Knowledge';
}

/**
 * Select an option
 */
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
    
    // Update stats
    updateTestStats();
    
    // Show feedback if configured
    if (testConfig.showAnswers === 'after') {
        showAnswerFeedback();
    }
    
    // Auto-advance to next question if enabled and answer is correct
    if (testConfig.showAnswers === 'after' && testConfig.questionOrder === 'random') {
        const question = appState.currentQuestions[currentIndex];
        if (optionIndex === question.correctAnswer) {
            setTimeout(() => {
                if (currentIndex < appState.currentQuestions.length - 1) {
                    nextQuestion();
                }
            }, 1500);
        }
    }
}

/**
 * Show answer feedback
 */
function showAnswerFeedback() {
    const currentIndex = appState.currentQuestionIndex;
    const question = appState.currentQuestions[currentIndex];
    const userAnswer = appState.userAnswers[currentIndex];
    const isCorrect = userAnswer === question.correctAnswer;
    
    let feedbackHTML = '';
    
    if (userAnswer === null) {
        return; // No answer selected
    }
    
    if (isCorrect) {
        feedbackHTML = `
            <div class="feedback-correct">
                <h5><i class="fas fa-check-circle"></i> Correct Answer!</h5>
                <p>Your selection <strong>${String.fromCharCode(65 + userAnswer)}</strong> is correct.</p>
            </div>
        `;
    } else {
        feedbackHTML = `
            <div class="feedback-incorrect">
                <h5><i class="fas fa-times-circle"></i> Incorrect Answer</h5>
                <p>Your selection <strong>${String.fromCharCode(65 + userAnswer)}</strong> is not correct.</p>
                <p>The correct answer is <strong>${String.fromCharCode(65 + question.correctAnswer)}</strong>.</p>
            </div>
        `;
    }
    
    // Add explanation
    feedbackHTML += `
        <div class="feedback-explanation">
            <h5><i class="fas fa-lightbulb"></i> Correct Answer</h5>
            <p><strong>${String.fromCharCode(65 + question.correctAnswer)}. ${question.options[question.correctAnswer]}</strong></p>
            ${question.note ? `<p><small>Note: ${question.note}</small></p>` : ''}
        </div>
    `;
    
    feedbackContent.innerHTML = feedbackHTML;
    answerFeedback.style.display = 'block';
    
    // Scroll to feedback
    answerFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
    
    markBtn.classList.toggle('marked', isMarked);
    markBtn.innerHTML = isMarked 
        ? '<i class="fas fa-bookmark"></i> Remove Mark'
        : '<i class="far fa-bookmark"></i> Mark for Review';
}

/**
 * Update question sidebar
 */
function updateQuestionSidebar() {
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
            questionSidebar.classList.remove('open');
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
    let answered = 0;
    
    appState.currentQuestions.forEach((question, index) => {
        if (appState.userAnswers[index] !== null) {
            answered++;
            if (appState.userAnswers[index] === question.correctAnswer) {
                correct++;
            } else {
                incorrect++;
            }
        }
    });
    
    correctCountElement.textContent = correct;
    incorrectCountElement.textContent = incorrect;
}

/**
 * Start the test timer
 */
function startTimer() {
    // Update timer immediately
    updateTimerDisplay();
    
    // Update timer every second
    appState.timerInterval = setInterval(() => {
        appState.timeRemaining--;
        
        if (appState.timeRemaining <= 0) {
            clearInterval(appState.timerInterval);
            submitTest(); // Auto-submit when time runs out
            return;
        }
        
        updateTimerDisplay();
    }, 1000);
}

/**
 * Update timer display
 */
function updateTimerDisplay() {
    timerElement.textContent = formatTime(appState.timeRemaining);
    
    // Change color when time is running low
    if (appState.timeRemaining < 300) { // 5 minutes
        timerElement.style.color = '#e74c3c';
        timerElement.style.fontWeight = 'bold';
    } else if (appState.timeRemaining < 600) { // 10 minutes
        timerElement.style.color = '#f39c12';
    } else {
        timerElement.style.color = 'white';
    }
}

// ===== TEST SUBMISSION & RESULTS =====

/**
 * Submit the test
 */
function submitTest() {
    // Stop timer
    if (appState.timerInterval) {
        clearInterval(appState.timerInterval);
        appState.timerInterval = null;
    }
    
    // Calculate results
    const results = calculateTestResults();
    appState.testResults = results;
    appState.testCompleted = true;
    
    // Update series progress
    updateSeriesProgress(results);
    
    // Display results
    showResultsScreen(results);
}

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
    results.passed = results.score >= 75; // 75% passing score
    
    return results;
}

/**
 * Update series progress with test results
 */
function updateSeriesProgress(results) {
    const testKey = `test${results.testNumber}`;
    
    appState.seriesProgress[testKey] = {
        completed: true,
        score: results.score,
        date: new Date().toISOString()
    };
    
    // Save progress
    saveProgress();
    
    // Update UI
    updateSeriesUI();
}

/**
 * Show results screen
 */
function showResultsScreen(results) {
    // Update test info
    resultsTestName.textContent = `Test ${results.testNumber} Results`;
    completionDateElement.textContent = formatDate(new Date());
    
    // Update score
    scorePercentElement.textContent = `${results.score}%`;
    
    // Update circle progress
    const circumference = 2 * Math.PI * 54;
    const offset = circumference - (results.score / 100) * circumference;
    circleProgress.style.strokeDashoffset = offset;
    
    // Update result counts
    resultCorrectElement.textContent = results.correctAnswers;
    resultIncorrectElement.textContent = results.incorrectAnswers;
    resultSkippedElement.textContent = results.skippedAnswers;
    resultTotalElement.textContent = results.totalQuestions;
    
    // Update pass/fail badge
    if (results.passed) {
        passFailBadge.innerHTML = `
            <span class="badge pass">PASS</span>
            <p>Congratulations! You passed Test ${results.testNumber}.</p>
        `;
    } else {
        const neededCorrect = Math.ceil(results.totalQuestions * 0.75);
        const neededMore = neededCorrect - results.correctAnswers;
        passFailBadge.innerHTML = `
            <span class="badge fail">FAIL</span>
            <p>You need <strong id="needed-score">${neededMore}</strong> more correct answers to pass (75% required).</p>
        `;
    }
    
    // Update performance stats
    timeTakenElement.textContent = formatTime(results.timeTaken);
    averageTimeElement.textContent = `${results.averageTimePerQuestion}s`;
    accuracyRateElement.textContent = `${results.accuracy}%`;
    
    // Calculate series progress
    let completedTests = 0;
    for (const test in appState.seriesProgress) {
        if (appState.seriesProgress[test].completed) {
            completedTests++;
        }
    }
    seriesProgressElement.textContent = `${completedTests}/3`;
    
    // Show next test card if passed and not the last test
    if (results.passed && results.testNumber < 3) {
        nextTestCard.style.display = 'block';
        passedTestName.textContent = `Test ${results.testNumber}`;
    } else {
        nextTestCard.style.display = 'none';
    }
    
    // Generate answers list
    generateAnswersList(results);
    
    // Switch to results screen
    showResultsScreenView();
}

/**
 * Generate answers list for review
 */
function generateAnswersList(results) {
    answersList.innerHTML = '';
    
    results.questionDetails.forEach((detail, index) => {
        const answerItem = document.createElement('div');
        const statusClass = detail.isCorrect ? 'correct' : detail.isSkipped ? 'skipped' : 'incorrect';
        const statusText = detail.isCorrect ? 'Correct' : detail.isSkipped ? 'Skipped' : 'Incorrect';
        
        answerItem.className = `answer-review-item ${statusClass}`;
        
        let userAnswerText = detail.isSkipped 
            ? '<em>Not answered</em>'
            : `<strong>${String.fromCharCode(65 + detail.userAnswer)}</strong>. ${detail.options[detail.userAnswer]}`;
        
        let correctAnswerText = `<strong>${String.fromCharCode(65 + detail.correctAnswer)}</strong>. ${detail.options[detail.correctAnswer]}`;
        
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
                <span class="review-status ${statusClass}">${statusText}</span>
                <span class="review-category">${detail.category ? detail.category.join(', ') : 'General'}</span>
            </div>
        `;
        
        answersList.appendChild(answerItem);
    });
}

// ===== SCREEN NAVIGATION =====

/**
 * Show test series selection screen
 */
function showTestSeriesScreen() {
    testSeriesScreen.style.display = 'block';
    testScreen.style.display = 'none';
    resultsScreen.style.display = 'none';
    
    // Update configuration from UI
    updateConfigFromUI();
    
    // Update series UI
    updateSeriesUI();
}

/**
 * Show test screen
 */
function showTestScreen() {
    testSeriesScreen.style.display = 'none';
    testScreen.style.display = 'block';
    resultsScreen.style.display = 'none';
    
    // Close sidebar on mobile
    if (window.innerWidth < 768) {
        questionSidebar.classList.remove('open');
    }
}

/**
 * Show results screen
 */
function showResultsScreenView() {
    testSeriesScreen.style.display = 'none';
    testScreen.style.display = 'none';
    resultsScreen.style.display = 'block';
}

/**
 * Update configuration from UI
 */
function updateConfigFromUI() {
    testConfig.timeLimit = parseInt(timeLimitSelect.value) || 60;
    testConfig.questionOrder = getSelectedRadioValue('question-order') || 'random';
    testConfig.showAnswers = getSelectedRadioValue('show-answers') || 'after';
}

// ===== EVENT LISTENERS =====

/**
 * Initialize event listeners
 */
function initEventListeners() {
    // Test series buttons
    startTest1Btn.addEventListener('click', () => startTest(1));
    startTest2Btn.addEventListener('click', () => startTest(2));
    startTest3Btn.addEventListener('click', () => startTest(3));
    
    // Configuration changes
    timeLimitSelect.addEventListener('change', () => {
        testConfig.timeLimit = parseInt(timeLimitSelect.value) || 60;
    });
    
    questionOrderRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            testConfig.questionOrder = getSelectedRadioValue('question-order') || 'random';
        });
    });
    
    showAnswersRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            testConfig.showAnswers = getSelectedRadioValue('show-answers') || 'after';
        });
    });
    
    // Reset progress
    resetProgressBtn.addEventListener('click', resetAllProgress);
    
    // Test screen navigation
    backToSeriesBtn.addEventListener('click', showTestSeriesScreen);
    prevBtn.addEventListener('click', previousQuestion);
    nextBtn.addEventListener('click', nextQuestion);
    markBtn.addEventListener('click', toggleMarkQuestion);
    submitTestBtn.addEventListener('click', submitTest);
    closeFeedbackBtn.addEventListener('click', () => {
        answerFeedback.style.display = 'none';
    });
    
    // Sidebar toggle
    toggleSidebarBtn.addEventListener('click', () => {
        questionSidebar.classList.toggle('open');
        const icon = toggleSidebarBtn.querySelector('i');
        icon.classList.toggle('fa-chevron-right');
        icon.classList.toggle('fa-chevron-left');
    });
    
    // Results screen navigation
    startNextTestBtn.addEventListener('click', () => {
        const nextTest = appState.currentTestNumber + 1;
        if (nextTest <= 3) {
            startTest(nextTest);
        }
    });
    
    reviewResultsBtn.addEventListener('click', () => {
        // Switch to review tab
        tabButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelector('[data-tab="review"]').classList.add('active');
        
        tabContents.forEach(content => content.classList.remove('active'));
        document.getElementById('review-tab').classList.add('active');
    });
    
    retakeTestBtn.addEventListener('click', () => {
        // Retake the same test
        startTest(appState.currentTestNumber);
    });
    
    backToSeriesBtn2.addEventListener('click', showTestSeriesScreen);
    
    printResultsBtn.addEventListener('click', () => {
        window.print();
    });
    
    // Results tabs
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.dataset.tab;
            
            // Update active tab button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Show selected tab content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `${tabId}-tab`) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter answers (simplified implementation)
            const items = document.querySelectorAll('.answer-review-item');
            items.forEach(item => {
                const isCorrect = item.classList.contains('correct');
                const isIncorrect = item.classList.contains('incorrect');
                const isSkipped = item.classList.contains('skipped');
                
                let showItem = false;
                
                switch(filter) {
                    case 'all':
                        showItem = true;
                        break;
                    case 'correct':
                        showItem = isCorrect;
                        break;
                    case 'incorrect':
                        showItem = isIncorrect;
                        break;
                    case 'marked':
                        showItem = item.querySelector('.review-status').textContent === 'Marked';
                        break;
                }
                
                item.style.display = showItem ? 'block' : 'none';
            });
        });
    });
    
    // Search answers
    searchAnswersBtn.addEventListener('click', searchAnswers);
    searchAnswersInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchAnswers();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

/**
 * Search answers
 */
function searchAnswers() {
    const searchTerm = searchAnswersInput.value.toLowerCase().trim();
    if (!searchTerm) return;
    
    const items = document.querySelectorAll('.answer-review-item');
    let foundCount = 0;
    
    items.forEach(item => {
        const questionText = item.querySelector('.review-question').textContent.toLowerCase();
        const shouldShow = questionText.includes(searchTerm);
        item.style.display = shouldShow ? 'block' : 'none';
        if (shouldShow) foundCount++;
    });
    
    if (foundCount === 0) {
        alert(`No questions found containing "${searchTerm}"`);
        // Show all items again
        items.forEach(item => item.style.display = 'block');
    }
}

/**
 * Handle keyboard shortcuts
 */
function handleKeyboardShortcuts(e) {
    // Only handle shortcuts when test screen is active
    if (testScreen.style.display !== 'block') return;
    
    switch(e.key) {
        case 'ArrowLeft':
            if (!prevBtn.disabled) previousQuestion();
            break;
        case 'ArrowRight':
            if (!nextBtn.disabled) nextQuestion();
            break;
        case '1':
        case '2':
        case '3':
            // Select option 1, 2, or 3
            const optionIndex = parseInt(e.key) - 1;
            if (optionIndex >= 0 && optionIndex < 3) {
                selectOption(optionIndex);
            }
            break;
        case 'm':
        case 'M':
            toggleMarkQuestion();
            break;
        case 'Enter':
            if (e.ctrlKey) {
                submitTest();
            }
            break;
        case 'Escape':
            if (answerFeedback.style.display === 'block') {
                answerFeedback.style.display = 'none';
            }
            break;
    }
}

// ===== INITIALIZATION =====

/**
 * Initialize the application
 */
function init() {
    console.log('Initializing HMV Test Series Application...');
    
    // ==== CHECK USER LOGIN STATUS FIRST ====
    const currentUser = localStorage.getItem('hmv_current_user') || sessionStorage.getItem('hmv_user');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Initialize configuration and event listeners FIRST
    loadProgress();
    updateConfigFromUI();
    initEventListeners();
    
    // THEN check login status
    if (!currentUser) {
        // User is NOT logged in
        console.log('No user logged in');
        
        // Check if we're on index.html
        if (currentPage === 'index.html') {
            const users = JSON.parse(localStorage.getItem('hmv_users') || '{}');
            const hasUsers = Object.keys(users.users || users).length > 0;
            
            if (hasUsers) {
                // Users exist but not logged in - show login modal or redirect after delay
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 100);
                // Don't return here - let the UI initialize first
            } else {
                // No users at all - redirect to register
                setTimeout(() => {
                    window.location.href = 'register.html';
                }, 100);
            }
        }
    } else {
        // User IS logged in
        console.log('User logged in:', currentUser);
        appState.currentUser = currentUser;
        appState.userProgress = window.getUserProgress ? window.getUserProgress(currentUser) : null;
        
        // Update UI for logged-in user
        updateUIForLoggedInUser();
        
        // If on login/register pages while logged in, redirect to index
        if (currentPage === 'login.html' || currentPage === 'register.html') {
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 100);
        }
    }
    
    // Update series UI
    updateSeriesUI();
    
    // Show test series screen by default (if on index.html)
    if (currentPage === 'index.html') {
        showTestSeriesScreen();
    }
    
    console.log('Application initialized successfully');
    console.log(`Available tests: ${Object.keys(drivingQuestions.questions).join(', ')}`);
    
    // Log initial state
    console.log('Initial configuration:', testConfig);
    console.log('Current user:', appState.currentUser);
    console.log('Current page:', currentPage);
}

// ===== WINDOW LOAD EVENT =====

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Export for debugging (optional)
if (typeof window !== 'undefined') {
    window.appState = appState;
    window.testConfig = testConfig;
    window.drivingQuestions = drivingQuestions;
}