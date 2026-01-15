/**
 * Chess Engine
 * Complete chess game logic with move validation, check detection, and special moves
 */

class Chess {
    constructor() {
        this.reset();
    }

    reset() {
        // Board representation: 8x8 array, null for empty squares
        this.board = this.getInitialBoard();
        this.turn = 'white';
        this.moveHistory = [];
        this.halfMoveClock = 0;
        this.fullMoveNumber = 1;
        this.castlingRights = {
            white: { kingSide: true, queenSide: true },
            black: { kingSide: true, queenSide: true }
        };
        this.enPassantTarget = null;
        this.positionHistory = [];
        this.gameOver = false;
        this.result = null;
    }

    getInitialBoard() {
        const board = Array(8).fill(null).map(() => Array(8).fill(null));

        // Set up black pieces (row 0 and 1)
        board[0] = [
            { type: 'rook', color: 'black' },
            { type: 'knight', color: 'black' },
            { type: 'bishop', color: 'black' },
            { type: 'queen', color: 'black' },
            { type: 'king', color: 'black' },
            { type: 'bishop', color: 'black' },
            { type: 'knight', color: 'black' },
            { type: 'rook', color: 'black' }
        ];
        board[1] = Array(8).fill(null).map(() => ({ type: 'pawn', color: 'black' }));

        // Set up white pieces (row 6 and 7)
        board[6] = Array(8).fill(null).map(() => ({ type: 'pawn', color: 'white' }));
        board[7] = [
            { type: 'rook', color: 'white' },
            { type: 'knight', color: 'white' },
            { type: 'bishop', color: 'white' },
            { type: 'queen', color: 'white' },
            { type: 'king', color: 'white' },
            { type: 'bishop', color: 'white' },
            { type: 'knight', color: 'white' },
            { type: 'rook', color: 'white' }
        ];

        return board;
    }

    getPiece(row, col) {
        if (row < 0 || row > 7 || col < 0 || col > 7) return null;
        return this.board[row][col];
    }

    setPiece(row, col, piece) {
        this.board[row][col] = piece;
    }

    // Convert algebraic notation to coordinates
    algebraicToCoords(algebraic) {
        const col = algebraic.charCodeAt(0) - 97; // 'a' = 0
        const row = 8 - parseInt(algebraic[1]); // '8' = 0
        return { row, col };
    }

    // Convert coordinates to algebraic notation
    coordsToAlgebraic(row, col) {
        const file = String.fromCharCode(97 + col);
        const rank = 8 - row;
        return `${file}${rank}`;
    }

    // Find king position for a color
    findKing(color) {
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.getPiece(row, col);
                if (piece && piece.type === 'king' && piece.color === color) {
                    return { row, col };
                }
            }
        }
        return null;
    }

    // Check if a square is attacked by a color
    isSquareAttacked(row, col, byColor) {
        // Check pawn attacks
        const pawnDir = byColor === 'white' ? 1 : -1;
        const pawnRow = row + pawnDir;
        for (const dc of [-1, 1]) {
            const piece = this.getPiece(pawnRow, col + dc);
            if (piece && piece.type === 'pawn' && piece.color === byColor) {
                return true;
            }
        }

        // Check knight attacks
        const knightMoves = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1]
        ];
        for (const [dr, dc] of knightMoves) {
            const piece = this.getPiece(row + dr, col + dc);
            if (piece && piece.type === 'knight' && piece.color === byColor) {
                return true;
            }
        }

        // Check king attacks
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                const piece = this.getPiece(row + dr, col + dc);
                if (piece && piece.type === 'king' && piece.color === byColor) {
                    return true;
                }
            }
        }

        // Check rook/queen attacks (straight lines)
        const straightDirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        for (const [dr, dc] of straightDirs) {
            let r = row + dr, c = col + dc;
            while (r >= 0 && r <= 7 && c >= 0 && c <= 7) {
                const piece = this.getPiece(r, c);
                if (piece) {
                    if (piece.color === byColor && (piece.type === 'rook' || piece.type === 'queen')) {
                        return true;
                    }
                    break;
                }
                r += dr;
                c += dc;
            }
        }

        // Check bishop/queen attacks (diagonals)
        const diagonalDirs = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
        for (const [dr, dc] of diagonalDirs) {
            let r = row + dr, c = col + dc;
            while (r >= 0 && r <= 7 && c >= 0 && c <= 7) {
                const piece = this.getPiece(r, c);
                if (piece) {
                    if (piece.color === byColor && (piece.type === 'bishop' || piece.type === 'queen')) {
                        return true;
                    }
                    break;
                }
                r += dr;
                c += dc;
            }
        }

        return false;
    }

    // Check if the current player's king is in check
    isInCheck(color = this.turn) {
        const kingPos = this.findKing(color);
        if (!kingPos) return false;
        const opponentColor = color === 'white' ? 'black' : 'white';
        return this.isSquareAttacked(kingPos.row, kingPos.col, opponentColor);
    }

    // Get all legal moves for a piece
    getLegalMoves(fromRow, fromCol) {
        const piece = this.getPiece(fromRow, fromCol);
        if (!piece || piece.color !== this.turn) return [];

        const pseudoLegalMoves = this.getPseudoLegalMoves(fromRow, fromCol);
        const legalMoves = [];

        for (const move of pseudoLegalMoves) {
            if (this.isMoveLegal(fromRow, fromCol, move.row, move.col, move.promotion)) {
                legalMoves.push(move);
            }
        }

        return legalMoves;
    }

    // Get pseudo-legal moves (moves that might leave king in check)
    getPseudoLegalMoves(fromRow, fromCol) {
        const piece = this.getPiece(fromRow, fromCol);
        if (!piece) return [];

        const moves = [];
        const color = piece.color;

        switch (piece.type) {
            case 'pawn':
                this.getPawnMoves(fromRow, fromCol, color, moves);
                break;
            case 'knight':
                this.getKnightMoves(fromRow, fromCol, color, moves);
                break;
            case 'bishop':
                this.getBishopMoves(fromRow, fromCol, color, moves);
                break;
            case 'rook':
                this.getRookMoves(fromRow, fromCol, color, moves);
                break;
            case 'queen':
                this.getBishopMoves(fromRow, fromCol, color, moves);
                this.getRookMoves(fromRow, fromCol, color, moves);
                break;
            case 'king':
                this.getKingMoves(fromRow, fromCol, color, moves);
                break;
        }

        return moves;
    }

    getPawnMoves(row, col, color, moves) {
        const direction = color === 'white' ? -1 : 1;
        const startRow = color === 'white' ? 6 : 1;
        const promotionRow = color === 'white' ? 0 : 7;

        // Single push
        const newRow = row + direction;
        if (newRow >= 0 && newRow <= 7 && !this.getPiece(newRow, col)) {
            if (newRow === promotionRow) {
                ['queen', 'rook', 'bishop', 'knight'].forEach(p => {
                    moves.push({ row: newRow, col, promotion: p });
                });
            } else {
                moves.push({ row: newRow, col });
            }

            // Double push from starting position
            if (row === startRow) {
                const doubleRow = row + 2 * direction;
                if (!this.getPiece(doubleRow, col)) {
                    moves.push({ row: doubleRow, col });
                }
            }
        }

        // Captures
        for (const dc of [-1, 1]) {
            const newCol = col + dc;
            if (newCol < 0 || newCol > 7) continue;

            const target = this.getPiece(newRow, newCol);
            const isEnPassant = this.enPassantTarget &&
                                this.enPassantTarget.row === newRow &&
                                this.enPassantTarget.col === newCol;

            if ((target && target.color !== color) || isEnPassant) {
                if (newRow === promotionRow) {
                    ['queen', 'rook', 'bishop', 'knight'].forEach(p => {
                        moves.push({ row: newRow, col: newCol, promotion: p });
                    });
                } else {
                    moves.push({ row: newRow, col: newCol });
                }
            }
        }
    }

    getKnightMoves(row, col, color, moves) {
        const offsets = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1]
        ];

        for (const [dr, dc] of offsets) {
            const newRow = row + dr;
            const newCol = col + dc;
            if (newRow < 0 || newRow > 7 || newCol < 0 || newCol > 7) continue;

            const target = this.getPiece(newRow, newCol);
            if (!target || target.color !== color) {
                moves.push({ row: newRow, col: newCol });
            }
        }
    }

    getBishopMoves(row, col, color, moves) {
        const directions = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
        this.getSlidingMoves(row, col, color, directions, moves);
    }

    getRookMoves(row, col, color, moves) {
        const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        this.getSlidingMoves(row, col, color, directions, moves);
    }

    getSlidingMoves(row, col, color, directions, moves) {
        for (const [dr, dc] of directions) {
            let r = row + dr, c = col + dc;
            while (r >= 0 && r <= 7 && c >= 0 && c <= 7) {
                const target = this.getPiece(r, c);
                if (!target) {
                    moves.push({ row: r, col: c });
                } else {
                    if (target.color !== color) {
                        moves.push({ row: r, col: c });
                    }
                    break;
                }
                r += dr;
                c += dc;
            }
        }
    }

    getKingMoves(row, col, color, moves) {
        // Regular moves
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                const newRow = row + dr;
                const newCol = col + dc;
                if (newRow < 0 || newRow > 7 || newCol < 0 || newCol > 7) continue;

                const target = this.getPiece(newRow, newCol);
                if (!target || target.color !== color) {
                    moves.push({ row: newRow, col: newCol });
                }
            }
        }

        // Castling
        if (!this.isInCheck(color)) {
            const rights = this.castlingRights[color];
            const baseRow = color === 'white' ? 7 : 0;
            const opponentColor = color === 'white' ? 'black' : 'white';

            // King side castling
            if (rights.kingSide) {
                if (!this.getPiece(baseRow, 5) && !this.getPiece(baseRow, 6)) {
                    if (!this.isSquareAttacked(baseRow, 5, opponentColor) &&
                        !this.isSquareAttacked(baseRow, 6, opponentColor)) {
                        moves.push({ row: baseRow, col: 6, castling: 'kingSide' });
                    }
                }
            }

            // Queen side castling
            if (rights.queenSide) {
                if (!this.getPiece(baseRow, 1) && !this.getPiece(baseRow, 2) && !this.getPiece(baseRow, 3)) {
                    if (!this.isSquareAttacked(baseRow, 2, opponentColor) &&
                        !this.isSquareAttacked(baseRow, 3, opponentColor)) {
                        moves.push({ row: baseRow, col: 2, castling: 'queenSide' });
                    }
                }
            }
        }
    }

    // Check if a move is legal (doesn't leave king in check)
    isMoveLegal(fromRow, fromCol, toRow, toCol, promotion = null) {
        const piece = this.getPiece(fromRow, fromCol);
        if (!piece) return false;

        // Make the move temporarily
        const capturedPiece = this.getPiece(toRow, toCol);
        const originalEnPassant = this.enPassantTarget;
        let enPassantCapture = null;

        // Handle en passant capture
        if (piece.type === 'pawn' && this.enPassantTarget &&
            toRow === this.enPassantTarget.row && toCol === this.enPassantTarget.col) {
            const captureRow = piece.color === 'white' ? toRow + 1 : toRow - 1;
            enPassantCapture = this.getPiece(captureRow, toCol);
            this.setPiece(captureRow, toCol, null);
        }

        this.setPiece(toRow, toCol, promotion ? { type: promotion, color: piece.color } : piece);
        this.setPiece(fromRow, fromCol, null);

        const inCheck = this.isInCheck(piece.color);

        // Restore the position
        this.setPiece(fromRow, fromCol, piece);
        this.setPiece(toRow, toCol, capturedPiece);
        if (enPassantCapture) {
            const captureRow = piece.color === 'white' ? toRow + 1 : toRow - 1;
            this.setPiece(captureRow, toCol, enPassantCapture);
        }
        this.enPassantTarget = originalEnPassant;

        return !inCheck;
    }

    // Make a move
    makeMove(fromRow, fromCol, toRow, toCol, promotion = null) {
        const piece = this.getPiece(fromRow, fromCol);
        if (!piece || piece.color !== this.turn) return null;

        // Validate move
        const legalMoves = this.getLegalMoves(fromRow, fromCol);
        const move = legalMoves.find(m =>
            m.row === toRow && m.col === toCol &&
            (m.promotion === promotion || (!m.promotion && !promotion))
        );

        if (!move) return null;

        // Record move for history
        const capturedPiece = this.getPiece(toRow, toCol);
        const moveRecord = {
            from: { row: fromRow, col: fromCol },
            to: { row: toRow, col: toCol },
            piece: { ...piece },
            captured: capturedPiece ? { ...capturedPiece } : null,
            promotion: promotion,
            castling: move.castling,
            enPassant: false,
            notation: ''
        };

        // Handle en passant capture
        if (piece.type === 'pawn' && this.enPassantTarget &&
            toRow === this.enPassantTarget.row && toCol === this.enPassantTarget.col) {
            const captureRow = piece.color === 'white' ? toRow + 1 : toRow - 1;
            moveRecord.captured = this.getPiece(captureRow, toCol);
            moveRecord.enPassant = true;
            this.setPiece(captureRow, toCol, null);
        }

        // Move the piece
        this.setPiece(toRow, toCol, promotion ? { type: promotion, color: piece.color } : piece);
        this.setPiece(fromRow, fromCol, null);

        // Handle castling
        if (move.castling) {
            const baseRow = piece.color === 'white' ? 7 : 0;
            if (move.castling === 'kingSide') {
                const rook = this.getPiece(baseRow, 7);
                this.setPiece(baseRow, 5, rook);
                this.setPiece(baseRow, 7, null);
            } else {
                const rook = this.getPiece(baseRow, 0);
                this.setPiece(baseRow, 3, rook);
                this.setPiece(baseRow, 0, null);
            }
        }

        // Update castling rights
        if (piece.type === 'king') {
            this.castlingRights[piece.color].kingSide = false;
            this.castlingRights[piece.color].queenSide = false;
        }
        if (piece.type === 'rook') {
            if (fromCol === 0) this.castlingRights[piece.color].queenSide = false;
            if (fromCol === 7) this.castlingRights[piece.color].kingSide = false;
        }
        // If rook is captured
        if (capturedPiece && capturedPiece.type === 'rook') {
            const capturedColor = capturedPiece.color;
            const baseRow = capturedColor === 'white' ? 7 : 0;
            if (toRow === baseRow && toCol === 0) this.castlingRights[capturedColor].queenSide = false;
            if (toRow === baseRow && toCol === 7) this.castlingRights[capturedColor].kingSide = false;
        }

        // Update en passant target
        if (piece.type === 'pawn' && Math.abs(toRow - fromRow) === 2) {
            this.enPassantTarget = {
                row: (fromRow + toRow) / 2,
                col: fromCol
            };
        } else {
            this.enPassantTarget = null;
        }

        // Update clocks
        if (piece.type === 'pawn' || capturedPiece) {
            this.halfMoveClock = 0;
        } else {
            this.halfMoveClock++;
        }

        if (this.turn === 'black') {
            this.fullMoveNumber++;
        }

        // Generate notation
        moveRecord.notation = this.generateNotation(moveRecord);

        // Add to history
        this.moveHistory.push(moveRecord);

        // Switch turn
        this.turn = this.turn === 'white' ? 'black' : 'white';

        // Check for game end conditions
        this.checkGameEnd();

        return moveRecord;
    }

    generateNotation(moveRecord) {
        const { piece, from, to, captured, promotion, castling, enPassant } = moveRecord;

        if (castling === 'kingSide') return 'O-O';
        if (castling === 'queenSide') return 'O-O-O';

        let notation = '';

        // Piece letter (pawns don't have one)
        if (piece.type !== 'pawn') {
            const pieceLetters = { knight: 'N', bishop: 'B', rook: 'R', queen: 'Q', king: 'K' };
            notation += pieceLetters[piece.type];
        }

        // Disambiguation (simplified - add file for pawns, could be improved)
        if (piece.type === 'pawn' && captured) {
            notation += String.fromCharCode(97 + from.col);
        }

        // Capture
        if (captured) {
            notation += 'x';
        }

        // Destination square
        notation += this.coordsToAlgebraic(to.row, to.col);

        // Promotion
        if (promotion) {
            const pieceLetters = { knight: 'N', bishop: 'B', rook: 'R', queen: 'Q' };
            notation += '=' + pieceLetters[promotion];
        }

        // Check/Checkmate markers will be added after the move is made
        const opponentColor = piece.color === 'white' ? 'black' : 'white';
        if (this.isInCheck(opponentColor)) {
            if (this.isCheckmate()) {
                notation += '#';
            } else {
                notation += '+';
            }
        }

        return notation;
    }

    // Check if current player is in checkmate
    isCheckmate() {
        if (!this.isInCheck()) return false;
        return !this.hasLegalMoves();
    }

    // Check if current player is in stalemate
    isStalemate() {
        if (this.isInCheck()) return false;
        return !this.hasLegalMoves();
    }

    // Check if current player has any legal moves
    hasLegalMoves() {
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.getPiece(row, col);
                if (piece && piece.color === this.turn) {
                    if (this.getLegalMoves(row, col).length > 0) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    // Check for insufficient material
    isInsufficientMaterial() {
        const pieces = { white: [], black: [] };

        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.getPiece(row, col);
                if (piece && piece.type !== 'king') {
                    pieces[piece.color].push({ type: piece.type, row, col });
                }
            }
        }

        const white = pieces.white;
        const black = pieces.black;

        // King vs King
        if (white.length === 0 && black.length === 0) return true;

        // King + minor piece vs King
        if (white.length === 0 && black.length === 1 &&
            (black[0].type === 'knight' || black[0].type === 'bishop')) return true;
        if (black.length === 0 && white.length === 1 &&
            (white[0].type === 'knight' || white[0].type === 'bishop')) return true;

        // King + Bishop vs King + Bishop (same color bishops)
        if (white.length === 1 && black.length === 1 &&
            white[0].type === 'bishop' && black[0].type === 'bishop') {
            const whiteSquareColor = (white[0].row + white[0].col) % 2;
            const blackSquareColor = (black[0].row + black[0].col) % 2;
            if (whiteSquareColor === blackSquareColor) return true;
        }

        return false;
    }

    // Check for 50 move rule
    isFiftyMoveRule() {
        return this.halfMoveClock >= 100;
    }

    checkGameEnd() {
        if (this.isCheckmate()) {
            this.gameOver = true;
            this.result = this.turn === 'white' ? 'black' : 'white';
            return 'checkmate';
        }

        if (this.isStalemate()) {
            this.gameOver = true;
            this.result = 'draw';
            return 'stalemate';
        }

        if (this.isInsufficientMaterial()) {
            this.gameOver = true;
            this.result = 'draw';
            return 'insufficient';
        }

        if (this.isFiftyMoveRule()) {
            this.gameOver = true;
            this.result = 'draw';
            return 'fifty-move';
        }

        return null;
    }

    // Get move history in standard notation
    getMoveHistory() {
        return this.moveHistory.map(m => m.notation);
    }

    // Get PGN-style move list
    getPGN() {
        let pgn = '';
        for (let i = 0; i < this.moveHistory.length; i++) {
            if (i % 2 === 0) {
                pgn += `${Math.floor(i / 2) + 1}. `;
            }
            pgn += this.moveHistory[i].notation + ' ';
        }
        return pgn.trim();
    }

    // Get FEN string for current position
    getFEN() {
        let fen = '';

        // Board position
        for (let row = 0; row < 8; row++) {
            let emptyCount = 0;
            for (let col = 0; col < 8; col++) {
                const piece = this.getPiece(row, col);
                if (!piece) {
                    emptyCount++;
                } else {
                    if (emptyCount > 0) {
                        fen += emptyCount;
                        emptyCount = 0;
                    }
                    const pieceChar = this.pieceToFENChar(piece);
                    fen += pieceChar;
                }
            }
            if (emptyCount > 0) fen += emptyCount;
            if (row < 7) fen += '/';
        }

        // Active color
        fen += ' ' + (this.turn === 'white' ? 'w' : 'b');

        // Castling rights
        let castling = '';
        if (this.castlingRights.white.kingSide) castling += 'K';
        if (this.castlingRights.white.queenSide) castling += 'Q';
        if (this.castlingRights.black.kingSide) castling += 'k';
        if (this.castlingRights.black.queenSide) castling += 'q';
        fen += ' ' + (castling || '-');

        // En passant
        if (this.enPassantTarget) {
            fen += ' ' + this.coordsToAlgebraic(this.enPassantTarget.row, this.enPassantTarget.col);
        } else {
            fen += ' -';
        }

        // Half move clock and full move number
        fen += ' ' + this.halfMoveClock;
        fen += ' ' + this.fullMoveNumber;

        return fen;
    }

    pieceToFENChar(piece) {
        const chars = {
            pawn: 'p', knight: 'n', bishop: 'b',
            rook: 'r', queen: 'q', king: 'k'
        };
        const char = chars[piece.type];
        return piece.color === 'white' ? char.toUpperCase() : char;
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Chess;
}
