// Game Configuration
const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

// Game State Variables
let secretNumber;
let attempts;
let previousGuesses;
let isGameOver;

// DOM Elements
const inputEl = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const restartBtn = document.getElementById('restart-btn');
const feedbackEl = document.getElementById('feedback-display');
const attemptsEl = document.getElementById('attempts-display');
const historyEl = document.getElementById('history-display');
const gameCard = document.getElementById('game-card');

/**
 * Initializes or resets the game state and UI
 */
function initGame() {
    // Reset state
    secretNumber = Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;
    attempts = 0;
    previousGuesses = [];
    isGameOver = false;

    // Reset UI
    inputEl.value = '';
    inputEl.disabled = false;
    guessBtn.disabled = false;
    
    feedbackEl.textContent = 'AWAITING INPUT';
    feedbackEl.className = 'feedback-text'; 
    
    attemptsEl.textContent = '0';
    historyEl.textContent = '-';
    
    restartBtn.classList.add('hidden');
    inputEl.focus();
}

/**
 * Handles the logic when a guess is submitted
 */
function handleGuess() {
    if (isGameOver) return;

    const guessVal = inputEl.value.trim();
    
    // Validation: Empty check
    if (guessVal === '') {
        showFeedback('ENTER A NUMBER!', 'error');
        triggerShake();
        return;
    }

    const guess = parseInt(guessVal, 10);

    // Validation: Number boundaries and validity
    if (isNaN(guess) || guess < MIN_NUMBER || guess > MAX_NUMBER) {
        showFeedback(`MUST BE ${MIN_NUMBER}-${MAX_NUMBER}!`, 'error');
        triggerShake();
        inputEl.value = '';
        return;
    }

    // Process valid guess
    attempts++;
    attemptsEl.textContent = attempts;
    previousGuesses.push(guess);
    historyEl.textContent = previousGuesses.join(', ');

    // Compare logic
    if (guess === secretNumber) {
        handleWin();
    } else if (guess > secretNumber) {
        showFeedback('TOO HIGH!', 'high');
        triggerShake();
    } else {
        showFeedback('TOO LOW!', 'low');
        triggerShake();
    }

    inputEl.value = '';
    if (!isGameOver) {
        inputEl.focus();
    }
}

/**
 * Triggers the win state
 */
function handleWin() {
    isGameOver = true;
    showFeedback(`CORRECT! IT WAS ${secretNumber}`, 'correct');
    
    // Disable inputs
    inputEl.disabled = true;
    guessBtn.disabled = true;
    
    // Show restart button
    restartBtn.classList.remove('hidden');
    restartBtn.focus();
}

/**
 * Updates the feedback display with text and styling classes
 */
function showFeedback(message, statusClass) {
    feedbackEl.textContent = message;
    feedbackEl.className = `feedback-text ${statusClass}`;
}

/**
 * Triggers a shake animation on the main game card for wrong/invalid answers
 */
function triggerShake() {
    // Remove class if it exists to allow re-triggering
    gameCard.classList.remove('shake');
    
    // Force a browser reflow to restart animation
    void gameCard.offsetWidth; 
    
    gameCard.classList.add('shake');
    
    // Clean up class after animation completes (400ms matching CSS)
    setTimeout(() => {
        gameCard.classList.remove('shake');
    }, 400);
}

// --- EVENT LISTENERS ---

// Click guess button
guessBtn.addEventListener('click', handleGuess);

// Press Enter in input field
inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        handleGuess();
    }
});

// Restart game
restartBtn.addEventListener('click', initGame);

// Start game on initial load
initGame();