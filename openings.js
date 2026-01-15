/**
 * Chess Opening Book
 * Maps move sequences to opening names
 * Format: moves in algebraic notation joined by spaces
 */

const OPENINGS = {
    // Starting Position
    "": "Starting Position",

    // King's Pawn Openings (1. e4)
    "e4": "King's Pawn Opening",
    "e4 e5": "Open Game",
    "e4 e5 Nf3": "King's Knight Opening",
    "e4 e5 Nf3 Nc6": "Two Knights Defense",

    // Ruy Lopez
    "e4 e5 Nf3 Nc6 Bb5": "Ruy Lopez (Spanish Game)",
    "e4 e5 Nf3 Nc6 Bb5 a6": "Ruy Lopez, Morphy Defense",
    "e4 e5 Nf3 Nc6 Bb5 a6 Ba4": "Ruy Lopez, Morphy Defense",
    "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6": "Ruy Lopez, Morphy Defense",
    "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O": "Ruy Lopez, Morphy Defense",
    "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7": "Ruy Lopez, Closed Defense",
    "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1": "Ruy Lopez, Closed Defense",
    "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5": "Ruy Lopez, Closed Defense",
    "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3": "Ruy Lopez, Closed Defense",
    "e4 e5 Nf3 Nc6 Bb5 a6 Bxc6": "Ruy Lopez, Exchange Variation",
    "e4 e5 Nf3 Nc6 Bb5 Nf6": "Ruy Lopez, Berlin Defense",
    "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4": "Ruy Lopez, Berlin Defense, Main Line",
    "e4 e5 Nf3 Nc6 Bb5 f5": "Ruy Lopez, Schliemann Defense",
    "e4 e5 Nf3 Nc6 Bb5 Nd4": "Ruy Lopez, Bird's Defense",
    "e4 e5 Nf3 Nc6 Bb5 Bc5": "Ruy Lopez, Classical Defense",
    "e4 e5 Nf3 Nc6 Bb5 d6": "Ruy Lopez, Steinitz Defense",
    "e4 e5 Nf3 Nc6 Bb5 g6": "Ruy Lopez, Smyslov Defense",

    // Italian Game
    "e4 e5 Nf3 Nc6 Bc4": "Italian Game",
    "e4 e5 Nf3 Nc6 Bc4 Bc5": "Giuoco Piano",
    "e4 e5 Nf3 Nc6 Bc4 Bc5 c3": "Giuoco Piano, Main Line",
    "e4 e5 Nf3 Nc6 Bc4 Bc5 b4": "Evans Gambit",
    "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4": "Evans Gambit Accepted",
    "e4 e5 Nf3 Nc6 Bc4 Nf6": "Two Knights Defense",
    "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5": "Two Knights Defense, Knight Attack",
    "e4 e5 Nf3 Nc6 Bc4 Nf6 d4": "Two Knights Defense, Max Lange Attack",
    "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5": "Two Knights Defense, Main Line",
    "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5": "Two Knights Defense, Polerio Defense",
    "e4 e5 Nf3 Nc6 Bc4 Be7": "Hungarian Defense",
    "e4 e5 Nf3 Nc6 Bc4 d6": "Italian Game, Giuoco Pianissimo",

    // Scotch Game
    "e4 e5 Nf3 Nc6 d4": "Scotch Game",
    "e4 e5 Nf3 Nc6 d4 exd4": "Scotch Game",
    "e4 e5 Nf3 Nc6 d4 exd4 Nxd4": "Scotch Game, Classical Variation",
    "e4 e5 Nf3 Nc6 d4 exd4 Bc4": "Scotch Gambit",
    "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5": "Scotch Game, Classical Variation",
    "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6": "Scotch Game, Schmidt Variation",

    // Petrov's Defense
    "e4 e5 Nf3 Nf6": "Petrov's Defense (Russian Game)",
    "e4 e5 Nf3 Nf6 Nxe5": "Petrov's Defense, Classical Attack",
    "e4 e5 Nf3 Nf6 Nxe5 d6": "Petrov's Defense, Classical Attack",
    "e4 e5 Nf3 Nf6 d4": "Petrov's Defense, Steinitz Attack",
    "e4 e5 Nf3 Nf6 Nc3": "Petrov's Defense, Three Knights Game",

    // Four Knights Game
    "e4 e5 Nf3 Nc6 Nc3": "Three Knights Game",
    "e4 e5 Nf3 Nc6 Nc3 Nf6": "Four Knights Game",
    "e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5": "Four Knights Game, Spanish Variation",
    "e4 e5 Nf3 Nc6 Nc3 Nf6 d4": "Four Knights Game, Scotch Variation",

    // Vienna Game
    "e4 e5 Nc3": "Vienna Game",
    "e4 e5 Nc3 Nf6": "Vienna Game",
    "e4 e5 Nc3 Nc6": "Vienna Game",
    "e4 e5 Nc3 Nf6 f4": "Vienna Gambit",
    "e4 e5 Nc3 Nf6 Bc4": "Vienna Game, Max Lange Defense",

    // Bishop's Opening
    "e4 e5 Bc4": "Bishop's Opening",
    "e4 e5 Bc4 Nf6": "Bishop's Opening, Berlin Defense",
    "e4 e5 Bc4 Bc5": "Bishop's Opening, Classical Variation",

    // King's Gambit
    "e4 e5 f4": "King's Gambit",
    "e4 e5 f4 exf4": "King's Gambit Accepted",
    "e4 e5 f4 exf4 Nf3": "King's Gambit Accepted, King's Knight Gambit",
    "e4 e5 f4 exf4 Bc4": "King's Gambit Accepted, Bishop's Gambit",
    "e4 e5 f4 d5": "King's Gambit Declined, Falkbeer Countergambit",
    "e4 e5 f4 Bc5": "King's Gambit Declined, Classical Variation",

    // Philidor Defense
    "e4 e5 Nf3 d6": "Philidor Defense",
    "e4 e5 Nf3 d6 d4": "Philidor Defense",
    "e4 e5 Nf3 d6 d4 Nf6": "Philidor Defense, Hanham Variation",
    "e4 e5 Nf3 d6 d4 exd4": "Philidor Defense, Exchange Variation",

    // Sicilian Defense
    "e4 c5": "Sicilian Defense",
    "e4 c5 Nf3": "Sicilian Defense, Open",
    "e4 c5 Nf3 d6": "Sicilian Defense, Old Sicilian",
    "e4 c5 Nf3 d6 d4": "Sicilian Defense, Open",
    "e4 c5 Nf3 d6 d4 cxd4": "Sicilian Defense, Open",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4": "Sicilian Defense, Open",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6": "Sicilian Defense, Open",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3": "Sicilian Defense, Open",

    // Sicilian Najdorf
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6": "Sicilian Defense, Najdorf Variation",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2": "Sicilian Najdorf, English Attack",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3": "Sicilian Najdorf, English Attack",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5": "Sicilian Najdorf, Main Line",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 f3": "Sicilian Najdorf, English Attack",

    // Sicilian Dragon
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6": "Sicilian Defense, Dragon Variation",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3": "Sicilian Dragon, Yugoslav Attack",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7": "Sicilian Dragon, Yugoslav Attack",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3": "Sicilian Dragon, Yugoslav Attack",

    // Sicilian Scheveningen
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6": "Sicilian Defense, Scheveningen Variation",

    // Sicilian Classical
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6": "Sicilian Defense, Classical Variation",

    // Sicilian Sveshnikov
    "e4 c5 Nf3 Nc6": "Sicilian Defense",
    "e4 c5 Nf3 Nc6 d4": "Sicilian Defense, Open",
    "e4 c5 Nf3 Nc6 d4 cxd4": "Sicilian Defense, Open",
    "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4": "Sicilian Defense, Open",
    "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6": "Sicilian Defense, Classical",
    "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3": "Sicilian Defense, Classical",
    "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5": "Sicilian Defense, Sveshnikov Variation",
    "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5": "Sicilian Sveshnikov, Main Line",

    // Sicilian Kan
    "e4 c5 Nf3 e6": "Sicilian Defense, Kan Variation",
    "e4 c5 Nf3 e6 d4": "Sicilian Defense, Kan Variation",
    "e4 c5 Nf3 e6 d4 cxd4": "Sicilian Defense, Kan Variation",
    "e4 c5 Nf3 e6 d4 cxd4 Nxd4": "Sicilian Defense, Kan Variation",
    "e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6": "Sicilian Defense, Kan Variation",

    // Sicilian Taimanov
    "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6": "Sicilian Defense, Taimanov Variation",

    // Sicilian Accelerated Dragon
    "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6": "Sicilian Defense, Accelerated Dragon",

    // Sicilian Closed
    "e4 c5 Nc3": "Sicilian Defense, Closed Variation",
    "e4 c5 Nc3 Nc6": "Sicilian Defense, Closed Variation",
    "e4 c5 Nc3 Nc6 g3": "Sicilian Defense, Closed Variation",

    // Sicilian Alapin
    "e4 c5 c3": "Sicilian Defense, Alapin Variation",

    // Sicilian Smith-Morra Gambit
    "e4 c5 d4": "Sicilian Defense, Smith-Morra Gambit",
    "e4 c5 d4 cxd4": "Sicilian Defense, Smith-Morra Gambit",
    "e4 c5 d4 cxd4 c3": "Sicilian Defense, Smith-Morra Gambit",

    // French Defense
    "e4 e6": "French Defense",
    "e4 e6 d4": "French Defense",
    "e4 e6 d4 d5": "French Defense",
    "e4 e6 d4 d5 Nc3": "French Defense, Paulsen Variation",
    "e4 e6 d4 d5 Nc3 Nf6": "French Defense, Classical Variation",
    "e4 e6 d4 d5 Nc3 Bb4": "French Defense, Winawer Variation",
    "e4 e6 d4 d5 Nc3 Bb4 e5": "French Defense, Winawer Variation",
    "e4 e6 d4 d5 Nc3 Bb4 e5 c5": "French Defense, Winawer Variation",
    "e4 e6 d4 d5 Nc3 dxe4": "French Defense, Rubinstein Variation",
    "e4 e6 d4 d5 Nd2": "French Defense, Tarrasch Variation",
    "e4 e6 d4 d5 Nd2 Nf6": "French Defense, Tarrasch Variation",
    "e4 e6 d4 d5 Nd2 c5": "French Defense, Tarrasch Variation",
    "e4 e6 d4 d5 e5": "French Defense, Advance Variation",
    "e4 e6 d4 d5 e5 c5": "French Defense, Advance Variation",
    "e4 e6 d4 d5 exd5": "French Defense, Exchange Variation",
    "e4 e6 d4 d5 exd5 exd5": "French Defense, Exchange Variation",

    // Caro-Kann Defense
    "e4 c6": "Caro-Kann Defense",
    "e4 c6 d4": "Caro-Kann Defense",
    "e4 c6 d4 d5": "Caro-Kann Defense",
    "e4 c6 d4 d5 Nc3": "Caro-Kann Defense, Main Line",
    "e4 c6 d4 d5 Nc3 dxe4": "Caro-Kann Defense, Main Line",
    "e4 c6 d4 d5 Nc3 dxe4 Nxe4": "Caro-Kann Defense, Main Line",
    "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5": "Caro-Kann Defense, Classical Variation",
    "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7": "Caro-Kann Defense, Smyslov Variation",
    "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6": "Caro-Kann Defense, Tartakower Variation",
    "e4 c6 d4 d5 Nd2": "Caro-Kann Defense, Two Knights Variation",
    "e4 c6 d4 d5 e5": "Caro-Kann Defense, Advance Variation",
    "e4 c6 d4 d5 e5 Bf5": "Caro-Kann Defense, Advance Variation, Main Line",
    "e4 c6 d4 d5 exd5": "Caro-Kann Defense, Exchange Variation",
    "e4 c6 d4 d5 exd5 cxd5": "Caro-Kann Defense, Exchange Variation",
    "e4 c6 Nc3": "Caro-Kann Defense, Two Knights Variation",
    "e4 c6 d4 d5 f3": "Caro-Kann Defense, Fantasy Variation",

    // Pirc Defense
    "e4 d6": "Pirc Defense",
    "e4 d6 d4": "Pirc Defense",
    "e4 d6 d4 Nf6": "Pirc Defense",
    "e4 d6 d4 Nf6 Nc3": "Pirc Defense, Main Line",
    "e4 d6 d4 Nf6 Nc3 g6": "Pirc Defense, Main Line",
    "e4 d6 d4 Nf6 Nc3 g6 f4": "Pirc Defense, Austrian Attack",
    "e4 d6 d4 Nf6 Nc3 g6 Be3": "Pirc Defense, 150 Attack",
    "e4 d6 d4 Nf6 Nc3 g6 Nf3": "Pirc Defense, Classical Variation",
    "e4 d6 d4 Nf6 Nc3 g6 Bg5": "Pirc Defense, Byrne Variation",

    // Scandinavian Defense
    "e4 d5": "Scandinavian Defense",
    "e4 d5 exd5": "Scandinavian Defense",
    "e4 d5 exd5 Qxd5": "Scandinavian Defense, Main Line",
    "e4 d5 exd5 Qxd5 Nc3": "Scandinavian Defense, Main Line",
    "e4 d5 exd5 Qxd5 Nc3 Qa5": "Scandinavian Defense, Main Line",
    "e4 d5 exd5 Nf6": "Scandinavian Defense, Modern Variation",
    "e4 d5 exd5 Nf6 d4": "Scandinavian Defense, Modern Variation",

    // Alekhine's Defense
    "e4 Nf6": "Alekhine's Defense",
    "e4 Nf6 e5": "Alekhine's Defense",
    "e4 Nf6 e5 Nd5": "Alekhine's Defense",
    "e4 Nf6 e5 Nd5 d4": "Alekhine's Defense, Main Line",
    "e4 Nf6 e5 Nd5 d4 d6": "Alekhine's Defense, Modern Variation",
    "e4 Nf6 e5 Nd5 c4": "Alekhine's Defense, Four Pawns Attack",

    // Modern Defense
    "e4 g6": "Modern Defense",
    "e4 g6 d4": "Modern Defense",
    "e4 g6 d4 Bg7": "Modern Defense",
    "e4 g6 d4 Bg7 Nc3": "Modern Defense, Standard Line",

    // Owen's Defense
    "e4 b6": "Owen's Defense",

    // Queen's Pawn Openings (1. d4)
    "d4": "Queen's Pawn Opening",
    "d4 d5": "Closed Game",
    "d4 d5 c4": "Queen's Gambit",
    "d4 d5 c4 e6": "Queen's Gambit Declined",
    "d4 d5 c4 e6 Nc3": "Queen's Gambit Declined",
    "d4 d5 c4 e6 Nc3 Nf6": "Queen's Gambit Declined",
    "d4 d5 c4 e6 Nc3 Nf6 Bg5": "Queen's Gambit Declined, Orthodox Defense",
    "d4 d5 c4 e6 Nc3 Nf6 Nf3": "Queen's Gambit Declined",
    "d4 d5 c4 e6 Nc3 Be7": "Queen's Gambit Declined, Orthodox Defense",
    "d4 d5 c4 e6 Nf3": "Queen's Gambit Declined",
    "d4 d5 c4 c6": "Slav Defense",
    "d4 d5 c4 c6 Nc3": "Slav Defense",
    "d4 d5 c4 c6 Nc3 Nf6": "Slav Defense",
    "d4 d5 c4 c6 Nc3 Nf6 Nf3": "Slav Defense, Main Line",
    "d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4": "Slav Defense, Main Line",
    "d4 d5 c4 c6 Nf3": "Slav Defense",
    "d4 d5 c4 c6 Nf3 Nf6": "Slav Defense",
    "d4 d5 c4 c6 Nf3 Nf6 Nc3": "Slav Defense, Main Line",
    "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6": "Semi-Slav Defense",
    "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5": "Semi-Slav Defense, Main Line",
    "d4 d5 c4 c6 Nf3 Nf6 e3": "Slav Defense, Quiet Variation",
    "d4 d5 c4 dxc4": "Queen's Gambit Accepted",
    "d4 d5 c4 dxc4 Nf3": "Queen's Gambit Accepted",
    "d4 d5 c4 dxc4 e3": "Queen's Gambit Accepted",
    "d4 d5 c4 dxc4 e4": "Queen's Gambit Accepted, Central Variation",
    "d4 d5 c4 Nc6": "Chigorin Defense",
    "d4 d5 c4 Bf5": "Baltic Defense",
    "d4 d5 c4 e5": "Albin Countergambit",
    "d4 d5 c4 c5": "Symmetrical Defense",

    // London System
    "d4 d5 Bf4": "London System",
    "d4 d5 Nf3 Nf6 Bf4": "London System",
    "d4 Nf6 Bf4": "London System",
    "d4 Nf6 Nf3 e6 Bf4": "London System",
    "d4 Nf6 Nf3 g6 Bf4": "London System",

    // Colle System
    "d4 d5 Nf3 Nf6 e3": "Colle System",
    "d4 d5 e3": "Colle System",

    // Torre Attack
    "d4 Nf6 Nf3 e6 Bg5": "Torre Attack",
    "d4 Nf6 Nf3 g6 Bg5": "Torre Attack",

    // Trompowsky Attack
    "d4 Nf6 Bg5": "Trompowsky Attack",
    "d4 Nf6 Bg5 Ne4": "Trompowsky Attack",
    "d4 Nf6 Bg5 e6": "Trompowsky Attack",
    "d4 Nf6 Bg5 d5": "Trompowsky Attack",

    // Indian Defenses
    "d4 Nf6": "Indian Defense",
    "d4 Nf6 c4": "Indian Defense",

    // King's Indian Defense
    "d4 Nf6 c4 g6": "King's Indian Defense",
    "d4 Nf6 c4 g6 Nc3": "King's Indian Defense",
    "d4 Nf6 c4 g6 Nc3 Bg7": "King's Indian Defense",
    "d4 Nf6 c4 g6 Nc3 Bg7 e4": "King's Indian Defense, Main Line",
    "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6": "King's Indian Defense, Main Line",
    "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3": "King's Indian Defense, Classical Variation",
    "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O": "King's Indian Defense, Classical Variation",
    "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2": "King's Indian Defense, Classical Variation",
    "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3": "King's Indian Defense, Saemisch Variation",
    "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2": "King's Indian Defense, Classical Variation",
    "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4": "King's Indian Defense, Four Pawns Attack",
    "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Bg5": "King's Indian Defense, Averbakh Variation",
    "d4 Nf6 c4 g6 Nc3 Bg7 Nf3": "King's Indian Defense, Fianchetto Variation",
    "d4 Nf6 c4 g6 Nc3 Bg7 g3": "King's Indian Defense, Fianchetto Variation",
    "d4 Nf6 c4 g6 g3": "King's Indian Defense, Fianchetto Variation",

    // Gruenfeld Defense
    "d4 Nf6 c4 g6 Nc3 d5": "Gruenfeld Defense",
    "d4 Nf6 c4 g6 Nc3 d5 cxd5": "Gruenfeld Defense, Exchange Variation",
    "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5": "Gruenfeld Defense, Exchange Variation",
    "d4 Nf6 c4 g6 Nc3 d5 Nf3": "Gruenfeld Defense",
    "d4 Nf6 c4 g6 Nc3 d5 Bf4": "Gruenfeld Defense",

    // Nimzo-Indian Defense
    "d4 Nf6 c4 e6": "Indian Defense",
    "d4 Nf6 c4 e6 Nc3": "Indian Defense",
    "d4 Nf6 c4 e6 Nc3 Bb4": "Nimzo-Indian Defense",
    "d4 Nf6 c4 e6 Nc3 Bb4 e3": "Nimzo-Indian Defense, Rubinstein Variation",
    "d4 Nf6 c4 e6 Nc3 Bb4 Qc2": "Nimzo-Indian Defense, Classical Variation",
    "d4 Nf6 c4 e6 Nc3 Bb4 Qb3": "Nimzo-Indian Defense, Spielmann Variation",
    "d4 Nf6 c4 e6 Nc3 Bb4 a3": "Nimzo-Indian Defense, Samisch Variation",
    "d4 Nf6 c4 e6 Nc3 Bb4 f3": "Nimzo-Indian Defense, Kmoch Variation",
    "d4 Nf6 c4 e6 Nc3 Bb4 Bg5": "Nimzo-Indian Defense, Leningrad Variation",

    // Queen's Indian Defense
    "d4 Nf6 c4 e6 Nf3": "Indian Defense",
    "d4 Nf6 c4 e6 Nf3 b6": "Queen's Indian Defense",
    "d4 Nf6 c4 e6 Nf3 b6 g3": "Queen's Indian Defense, Fianchetto Variation",
    "d4 Nf6 c4 e6 Nf3 b6 a3": "Queen's Indian Defense, Petrosian Variation",
    "d4 Nf6 c4 e6 Nf3 b6 Nc3": "Queen's Indian Defense",
    "d4 Nf6 c4 e6 Nf3 Bb4+": "Bogo-Indian Defense",

    // Bogo-Indian Defense
    "d4 Nf6 c4 e6 Nf3 Bb4+": "Bogo-Indian Defense",
    "d4 Nf6 c4 e6 Nf3 Bb4+ Bd2": "Bogo-Indian Defense",
    "d4 Nf6 c4 e6 Nf3 Bb4+ Nbd2": "Bogo-Indian Defense",

    // Catalan Opening
    "d4 Nf6 c4 e6 g3": "Catalan Opening",
    "d4 Nf6 c4 e6 g3 d5": "Catalan Opening",
    "d4 Nf6 c4 e6 g3 d5 Bg2": "Catalan Opening",
    "d4 d5 c4 e6 Nf3 Nf6 g3": "Catalan Opening",
    "d4 d5 c4 e6 g3": "Catalan Opening",

    // Benoni Defense
    "d4 Nf6 c4 c5": "Benoni Defense",
    "d4 Nf6 c4 c5 d5": "Benoni Defense",
    "d4 Nf6 c4 c5 d5 e6": "Modern Benoni",
    "d4 Nf6 c4 c5 d5 e6 Nc3": "Modern Benoni",
    "d4 Nf6 c4 c5 d5 e6 Nc3 exd5": "Modern Benoni",
    "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5": "Modern Benoni",
    "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6": "Modern Benoni",
    "d4 Nf6 c4 c5 d5 b5": "Benko Gambit",
    "d4 Nf6 c4 c5 d5 b5 cxb5": "Benko Gambit Accepted",
    "d4 Nf6 c4 c5 d5 b5 cxb5 a6": "Benko Gambit Accepted",
    "d4 c5": "Benoni Defense",
    "d4 c5 d5": "Benoni Defense",

    // Dutch Defense
    "d4 f5": "Dutch Defense",
    "d4 f5 c4": "Dutch Defense",
    "d4 f5 g3": "Dutch Defense, Fianchetto Variation",
    "d4 f5 Nc3": "Dutch Defense",
    "d4 f5 c4 Nf6": "Dutch Defense, Classical Variation",
    "d4 f5 c4 Nf6 g3": "Dutch Defense, Leningrad Variation",
    "d4 f5 c4 Nf6 g3 g6": "Dutch Defense, Leningrad Variation",
    "d4 f5 c4 e6": "Dutch Defense, Stonewall Variation",
    "d4 f5 c4 e6 Nc3 Nf6 g3 d5": "Dutch Defense, Stonewall Variation",
    "d4 f5 e4": "Dutch Defense, Staunton Gambit",

    // English Opening (1. c4)
    "c4": "English Opening",
    "c4 e5": "English Opening, Reversed Sicilian",
    "c4 e5 Nc3": "English Opening, Reversed Sicilian",
    "c4 e5 Nc3 Nf6": "English Opening, Four Knights Variation",
    "c4 e5 Nc3 Nc6": "English Opening, Reversed Sicilian",
    "c4 e5 g3": "English Opening, Reversed Sicilian",
    "c4 c5": "English Opening, Symmetrical Variation",
    "c4 c5 Nc3": "English Opening, Symmetrical Variation",
    "c4 c5 Nf3": "English Opening, Symmetrical Variation",
    "c4 c5 g3": "English Opening, Symmetrical Variation",
    "c4 Nf6": "English Opening, Indian Defense",
    "c4 Nf6 Nc3": "English Opening, Indian Defense",
    "c4 Nf6 Nc3 e6": "English Opening, Agincourt Defense",
    "c4 Nf6 Nc3 g6": "English Opening, King's Indian Setup",
    "c4 e6": "English Opening, Agincourt Defense",
    "c4 c6": "English Opening, Caro-Kann Setup",
    "c4 g6": "English Opening, King's English",
    "c4 f5": "English Opening, Anglo-Dutch",

    // Reti Opening (1. Nf3)
    "Nf3": "Reti Opening",
    "Nf3 d5": "Reti Opening",
    "Nf3 d5 c4": "Reti Opening",
    "Nf3 d5 g3": "Reti Opening, King's Indian Attack",
    "Nf3 Nf6": "Reti Opening",
    "Nf3 Nf6 c4": "Reti Opening",
    "Nf3 Nf6 g3": "Reti Opening, King's Indian Attack",

    // King's Indian Attack
    "Nf3 d5 g3 Nf6 Bg2": "King's Indian Attack",
    "Nf3 d5 g3 c6": "King's Indian Attack",
    "e4 e6 d3": "King's Indian Attack",
    "e4 c5 Nf3 e6 d3": "King's Indian Attack vs Sicilian",

    // Irregular Openings
    "g3": "Hungarian Opening (King's Fianchetto)",
    "g3 d5": "Hungarian Opening",
    "b3": "Larsen's Opening (Nimzo-Larsen Attack)",
    "b3 e5": "Larsen's Opening",
    "b4": "Sokolsky Opening (Polish Opening)",
    "f4": "Bird's Opening",
    "f4 d5": "Bird's Opening",
    "f4 d5 Nf3": "Bird's Opening",
    "f4 e5": "From's Gambit",
    "Nc3": "Dunst Opening (Van Geet Opening)",
    "e3": "Van't Kruijs Opening",
    "d3": "Mieses Opening",
    "a3": "Anderssen's Opening",
    "g4": "Grob's Attack",
    "h3": "Clemenz Opening",
    "Na3": "Sodium Attack",
    "Nh3": "Amar Opening"
};

/**
 * Get the opening name for a given move sequence
 * @param {string[]} moves - Array of moves in algebraic notation
 * @returns {string} - Name of the opening
 */
function getOpeningName(moves) {
    // Join moves to create lookup key
    const moveString = moves.join(' ');

    // Try to find exact match first
    if (OPENINGS[moveString]) {
        return OPENINGS[moveString];
    }

    // If no exact match, find the longest matching prefix
    let longestMatch = "";
    let longestMatchName = "Starting Position";

    for (const key in OPENINGS) {
        if (moveString.startsWith(key) && key.length > longestMatch.length) {
            longestMatch = key;
            longestMatchName = OPENINGS[key];
        }
    }

    return longestMatchName;
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { OPENINGS, getOpeningName };
}
