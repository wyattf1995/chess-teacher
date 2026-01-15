# Chess Teacher

A chess application that teaches you openings as you play. As moves are made, the app displays the name of the current opening or position.

## Features

- **Interactive Chess Board**: Click to select and move pieces
- **Opening Detection**: Displays the name of the opening/position as moves are played
- **Game Clock**: Configurable time controls with increment support
- **Full Chess Rules**: Includes castling, en passant, pawn promotion, check/checkmate detection
- **Move History**: Track all moves in standard algebraic notation

## Time Controls

Choose from various game durations:
- 1, 3, 5, 10, 15, or 30 minutes

Choose increment per move:
- 0, 1, 2, 3, 5, or 10 seconds

## Opening Book

The app includes a comprehensive opening book covering:
- King's Pawn Openings (Ruy Lopez, Italian Game, Sicilian, French, Caro-Kann, etc.)
- Queen's Pawn Openings (Queen's Gambit, London System, King's Indian, etc.)
- English Opening
- Reti Opening
- And many more variations

## Usage

1. Open `index.html` in a web browser
2. Configure your game settings (duration, increment, color)
3. Click "Start Game"
4. Play by clicking pieces to select them, then clicking destination squares
5. Watch the opening name update as the game progresses

## Local Development

No build process required. Simply serve the files with any static file server or open `index.html` directly in a browser.

```bash
# Example using Python
python -m http.server 8000

# Example using Node.js
npx serve
```

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and responsive design
- `chess.js` - Complete chess engine with move validation
- `openings.js` - Opening book database
- `app.js` - Main application logic

## License

MIT
