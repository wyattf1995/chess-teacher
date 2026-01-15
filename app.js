/**
 * Chess Teacher Application
 * Main application logic connecting all components
 */

// Game state
let game = null;
let playerColor = 'white';
let boardOrientation = 'white';
let selectedSquare = null;
let validMoves = [];
let gameSettings = {
    duration: 5,
    increment: 0
};
let clocks = {
    white: 0,
    black: 0
};
let clockInterval = null;
let gameActive = false;

// Piece Unicode characters
const PIECE_SYMBOLS = {
    white: {
        king: '\u2654',
        queen: '\u2655',
        rook: '\u2656',
        bishop: '\u2657',
        knight: '\u2658',
        pawn: '\u2659'
    },
    black: {
        king: '\u265A',
        queen: '\u265B',
        rook: '\u265C',
        bishop: '\u265D',
        knight: '\u265E',
        pawn: '\u265F'
    }
};

// DOM Elements
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const boardElement = document.getElementById('board');
const whiteClockElement = document.getElementById('white-clock');
const blackClockElement = document.getElementById('black-clock');
const openingNameElement = document.getElementById('opening-name');
const moveHistoryElement = document.getElementById('move-history');
const gameOverModal = document.getElementById('game-over-modal');
const gameResultElement = document.getElementById('game-result');
const gameResultReasonElement = document.getElementById('game-result-reason');

// Initialize event listeners
function init() {
    // Start screen button groups
    document.querySelectorAll('.button-group').forEach(group => {
        group.addEventListener('click', handleOptionSelect);
    });

    // Start game button
    document.getElementById('start-btn').addEventListener('click', startGame);

    // Game control buttons
    document.getElementById('resign-btn').addEventListener('click', handleResign);
    document.getElementById('draw-btn').addEventListener('click', handleDrawOffer);
    document.getElementById('new-game-btn').addEventListener('click', showStartScreen);
    document.getElementById('play-again-btn').addEventListener('click', showStartScreen);
}

// Handle option button selection
function handleOptionSelect(e) {
    if (!e.target.classList.contains('option-btn')) return;

    const group = e.currentTarget;
    group.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    e.target.classList.add('selected');

    // Update settings based on selection
    if (e.target.dataset.duration) {
        gameSettings.duration = parseInt(e.target.dataset.duration);
    }
    if (e.target.dataset.increment !== undefined) {
        gameSettings.increment = parseInt(e.target.dataset.increment);
    }
    if (e.target.dataset.color) {
        if (e.target.dataset.color === 'random') {
            playerColor = Math.random() < 0.5 ? 'white' : 'black';
        } else {
            playerColor = e.target.dataset.color;
        }
    }
}

// Start a new game
function startGame() {
    // Initialize game
    game = new Chess();
    gameActive = true;
    selectedSquare = null;
    validMoves = [];

    // Set board orientation based on player color
    boardOrientation = playerColor;

    // Initialize clocks (in milliseconds)
    clocks.white = gameSettings.duration * 60 * 1000;
    clocks.black = gameSettings.duration * 60 * 1000;

    // Switch screens
    startScreen.classList.remove('active');
    gameScreen.classList.add('active');
    gameOverModal.classList.remove('active');

    // Render initial board
    renderBoard();
    updateClockDisplay();
    updateOpeningDisplay();
    updateMoveHistory();

    // Start clock for white (first to move)
    startClock();
}

// Render the chess board
function renderBoard() {
    boardElement.innerHTML = '';

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            // Adjust for board orientation
            const displayRow = boardOrientation === 'white' ? row : 7 - row;
            const displayCol = boardOrientation === 'white' ? col : 7 - col;

            const square = document.createElement('div');
            square.className = 'square';
            square.classList.add((displayRow + displayCol) % 2 === 0 ? 'light' : 'dark');
            square.dataset.row = displayRow;
            square.dataset.col = displayCol;

            // Add coordinates on edge squares
            if (col === 7) {
                const rank = document.createElement('span');
                rank.className = 'coord-rank';
                rank.textContent = 8 - displayRow;
                square.appendChild(rank);
            }
            if (row === 7) {
                const file = document.createElement('span');
                file.className = 'coord-file';
                file.textContent = String.fromCharCode(97 + displayCol);
                square.appendChild(file);
            }

            // Add piece if present
            const piece = game.getPiece(displayRow, displayCol);
            if (piece) {
                const pieceSpan = document.createElement('span');
                pieceSpan.className = 'piece';
                pieceSpan.textContent = PIECE_SYMBOLS[piece.color][piece.type];
                square.appendChild(pieceSpan);
            }

            // Highlight selected square
            if (selectedSquare && selectedSquare.row === displayRow && selectedSquare.col === displayCol) {
                square.classList.add('selected');
            }

            // Highlight valid moves
            const isValidMove = validMoves.some(m => m.row === displayRow && m.col === displayCol);
            if (isValidMove) {
                const targetPiece = game.getPiece(displayRow, displayCol);
                square.classList.add(targetPiece ? 'valid-capture' : 'valid-move');
            }

            // Highlight last move
            if (game.moveHistory.length > 0) {
                const lastMove = game.moveHistory[game.moveHistory.length - 1];
                if ((lastMove.from.row === displayRow && lastMove.from.col === displayCol) ||
                    (lastMove.to.row === displayRow && lastMove.to.col === displayCol)) {
                    square.classList.add('last-move');
                }
            }

            // Highlight king in check
            if (game.isInCheck()) {
                const kingPos = game.findKing(game.turn);
                if (kingPos && kingPos.row === displayRow && kingPos.col === displayCol) {
                    square.classList.add('check');
                }
            }

            // Add click handler
            square.addEventListener('click', handleSquareClick);

            boardElement.appendChild(square);
        }
    }
}

// Handle square click
function handleSquareClick(e) {
    if (!gameActive || game.gameOver) return;

    const square = e.currentTarget;
    const row = parseInt(square.dataset.row);
    const col = parseInt(square.dataset.col);

    // Check if clicking on a valid move destination
    const isValidMove = validMoves.some(m => m.row === row && m.col === col);

    if (isValidMove && selectedSquare) {
        // Make the move
        const move = validMoves.find(m => m.row === row && m.col === col);

        // Check for pawn promotion
        if (move.promotion) {
            showPromotionDialog(selectedSquare.row, selectedSquare.col, row, col);
        } else {
            makeMove(selectedSquare.row, selectedSquare.col, row, col);
        }
    } else {
        // Select a piece or deselect
        const piece = game.getPiece(row, col);

        if (piece && piece.color === game.turn && piece.color === playerColor) {
            // Select this piece
            selectedSquare = { row, col };
            validMoves = game.getLegalMoves(row, col);
        } else {
            // Deselect
            selectedSquare = null;
            validMoves = [];
        }

        renderBoard();
    }
}

// Make a move
function makeMove(fromRow, fromCol, toRow, toCol, promotion = null) {
    const moveResult = game.makeMove(fromRow, fromCol, toRow, toCol, promotion);

    if (moveResult) {
        // Add increment to the player who just moved
        const movedColor = moveResult.piece.color;
        clocks[movedColor] += gameSettings.increment * 1000;

        // Clear selection
        selectedSquare = null;
        validMoves = [];

        // Update UI
        renderBoard();
        updateOpeningDisplay();
        updateMoveHistory();
        updateClockDisplay();

        // Check for game end
        if (game.gameOver) {
            endGame();
        } else {
            // If it's now the computer's turn (opponent), they could make a move
            // For now this is player vs player on same device
        }
    }
}

// Show promotion dialog
function showPromotionDialog(fromRow, fromCol, toRow, toCol) {
    // Create promotion modal if it doesn't exist
    let promotionModal = document.querySelector('.promotion-modal');
    if (!promotionModal) {
        promotionModal = document.createElement('div');
        promotionModal.className = 'promotion-modal';
        document.body.appendChild(promotionModal);
    }

    const color = game.turn;
    const pieces = ['queen', 'rook', 'bishop', 'knight'];

    promotionModal.innerHTML = pieces.map(piece => `
        <span class="promotion-piece" data-piece="${piece}">
            ${PIECE_SYMBOLS[color][piece]}
        </span>
    `).join('');

    promotionModal.classList.add('active');

    // Add click handlers
    promotionModal.querySelectorAll('.promotion-piece').forEach(el => {
        el.addEventListener('click', () => {
            const piece = el.dataset.piece;
            promotionModal.classList.remove('active');
            makeMove(fromRow, fromCol, toRow, toCol, piece);
        });
    });
}

// Update opening display
function updateOpeningDisplay() {
    const moves = game.getMoveHistory();
    const openingName = getOpeningName(moves);
    openingNameElement.textContent = openingName;
}

// Update move history display
function updateMoveHistory() {
    moveHistoryElement.innerHTML = '';

    const moves = game.moveHistory;
    for (let i = 0; i < moves.length; i += 2) {
        const moveEntry = document.createElement('span');
        moveEntry.className = 'move-entry';

        const moveNumber = document.createElement('span');
        moveNumber.className = 'move-number';
        moveNumber.textContent = `${Math.floor(i / 2) + 1}.`;

        const whiteMove = document.createElement('span');
        whiteMove.className = 'move';
        whiteMove.textContent = moves[i].notation;

        moveEntry.appendChild(moveNumber);
        moveEntry.appendChild(whiteMove);

        if (moves[i + 1]) {
            const blackMove = document.createElement('span');
            blackMove.className = 'move';
            blackMove.textContent = moves[i + 1].notation;
            moveEntry.appendChild(blackMove);
        }

        moveHistoryElement.appendChild(moveEntry);
    }

    // Scroll to bottom
    moveHistoryElement.scrollTop = moveHistoryElement.scrollHeight;
}

// Clock functions
function startClock() {
    if (clockInterval) {
        clearInterval(clockInterval);
    }

    clockInterval = setInterval(() => {
        if (!gameActive || game.gameOver) {
            clearInterval(clockInterval);
            return;
        }

        // Decrement active player's clock
        clocks[game.turn] -= 100;

        // Check for time out
        if (clocks[game.turn] <= 0) {
            clocks[game.turn] = 0;
            game.gameOver = true;
            game.result = game.turn === 'white' ? 'black' : 'white';
            endGame('timeout');
        }

        updateClockDisplay();
    }, 100);
}

function updateClockDisplay() {
    whiteClockElement.textContent = formatTime(clocks.white);
    blackClockElement.textContent = formatTime(clocks.black);

    // Update active clock styling
    whiteClockElement.classList.toggle('active', game.turn === 'white' && gameActive);
    blackClockElement.classList.toggle('active', game.turn === 'black' && gameActive);

    // Low time warning (under 30 seconds)
    whiteClockElement.classList.toggle('low-time', clocks.white < 30000 && clocks.white > 0);
    blackClockElement.classList.toggle('low-time', clocks.black < 30000 && clocks.black > 0);
}

function formatTime(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Game end handlers
function endGame(reason = null) {
    gameActive = false;
    if (clockInterval) {
        clearInterval(clockInterval);
    }

    let resultText = '';
    let reasonText = '';

    if (game.result === 'draw') {
        resultText = 'Draw!';
        if (reason === 'stalemate') {
            reasonText = 'Stalemate';
        } else if (reason === 'insufficient') {
            reasonText = 'Insufficient material';
        } else if (reason === 'fifty-move') {
            reasonText = '50-move rule';
        } else if (reason === 'agreement') {
            reasonText = 'By agreement';
        } else {
            reasonText = 'Game drawn';
        }
    } else {
        const winner = game.result;
        resultText = `${winner.charAt(0).toUpperCase() + winner.slice(1)} wins!`;

        if (reason === 'timeout') {
            reasonText = 'On time';
        } else if (reason === 'resignation') {
            reasonText = 'By resignation';
        } else if (game.isCheckmate()) {
            reasonText = 'Checkmate';
        } else {
            reasonText = '';
        }
    }

    gameResultElement.textContent = resultText;
    gameResultReasonElement.textContent = reasonText;
    gameOverModal.classList.add('active');
}

function handleResign() {
    if (!gameActive || game.gameOver) return;

    if (confirm('Are you sure you want to resign?')) {
        game.gameOver = true;
        game.result = playerColor === 'white' ? 'black' : 'white';
        endGame('resignation');
    }
}

function handleDrawOffer() {
    if (!gameActive || game.gameOver) return;

    // For local play, just accept the draw
    if (confirm('Offer a draw? (In local play, this will end the game as a draw)')) {
        game.gameOver = true;
        game.result = 'draw';
        endGame('agreement');
    }
}

function showStartScreen() {
    gameActive = false;
    if (clockInterval) {
        clearInterval(clockInterval);
    }

    gameScreen.classList.remove('active');
    gameOverModal.classList.remove('active');
    startScreen.classList.add('active');
}

// Initialize the app
document.addEventListener('DOMContentLoaded', init);
