// Game State Management
const GameState = {
    score: 0,
    lives: 3,
    level: 1,
    highScore: localStorage.getItem('roadCrosserHighScore') || 0,
    gameRunning: true,
    gamePaused: false,
    soundEnabled: true,
    musicEnabled: true,
    invulnerable: false,
    invulnerabilityTimer: 0,
    autoCross: false,
    autoCrossTarget: null,
    autoCrossSpeed: 2,
    inComfortZone: false,
    comfortZoneTimer: 0,
    crosswalkBonus: 0,
    lastCrosswalkUsed: null,
    frameCount: 0,

    reset() {
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.gameRunning = true;
        this.gamePaused = false;
        this.invulnerable = false;
        this.invulnerabilityTimer = 0;
        this.frameCount = 0;
        this.autoCross = false;
        this.autoCrossTarget = null;
        this.inComfortZone = false;
        this.comfortZoneTimer = 0;
        this.crosswalkBonus = 0;
        this.lastCrosswalkUsed = null;
    },

    updateScore() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('lives').textContent = this.lives;
        document.getElementById('level').textContent = this.level;
        document.getElementById('highScore').textContent = this.highScore;
        
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('roadCrosserHighScore', this.highScore);
        }
    }
};