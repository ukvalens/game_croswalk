// Main Game Logic
const Game = {
    canvas: null,
    ctx: null,
    WIDTH: 600,
    HEIGHT: 600,

    init() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.WIDTH = this.canvas.width;
        this.HEIGHT = this.canvas.height;

        Player.init(this.WIDTH, this.HEIGHT);
        Traffic.init();
        GameState.updateScore();
        
        this.setupEventListeners();
        this.gameLoop();
    },

    setupEventListeners() {
        const keys = {};
        
        document.addEventListener('keydown', e => {
            keys[e.key] = true;
            
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
                e.preventDefault();
            }
            
            if (e.key === ' ') {
                if (GameState.inComfortZone || GameState.gamePaused) {
                    this.togglePause();
                }
                e.preventDefault();
            }
            
            if (e.key === 'Enter') {
                this.toggleAutoCross();
                e.preventDefault();
            }
        });
        
        document.addEventListener('keyup', e => {
            keys[e.key] = false;
        });

        // Touch controls
        let touchStartX = 0, touchStartY = 0;
        
        this.canvas.addEventListener('touchstart', e => {
            e.preventDefault();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        });
        
        this.canvas.addEventListener('touchend', e => {
            e.preventDefault();
            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            
            const deltaX = touchEndX - touchStartX;
            const deltaY = touchEndY - touchStartY;
            const step = 25;
            
            if (Math.abs(deltaX) > Math.abs(deltaY)) {
                if (deltaX > 30 && Player.x + Player.size < this.WIDTH) {
                    Player.x += step;
                } else if (deltaX < -30 && Player.x > 0) {
                    Player.x -= step;
                }
            } else {
                if (deltaY > 30 && Player.y + Player.size < this.HEIGHT - 20) {
                    Player.y += step;
                } else if (deltaY < -30 && Player.y > 0) {
                    Player.y -= step;
                }
            }
        });

        this.handleMovement = () => {
            if (GameState.gamePaused || !GameState.gameRunning) return;
            
            const step = 25;
            
            if ((keys['ArrowLeft'] || keys['a']) && Player.x > 0) {
                Player.x -= step;
            }
            if ((keys['ArrowRight'] || keys['d']) && Player.x + Player.size < this.WIDTH) {
                Player.x += step;
            }
            if ((keys['ArrowUp'] || keys['w']) && Player.y > 0) {
                Player.y -= step;
            }
            if ((keys['ArrowDown'] || keys['s']) && Player.y + Player.size < this.HEIGHT - 20) {
                Player.y += step;
            }
        };
    },

    update() {
        if (GameState.gamePaused || !GameState.gameRunning) return;
        
        GameState.frameCount++;
        this.handleMovement();
        Traffic.update();
    },

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.WIDTH, this.HEIGHT);
        
        // Draw background
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.HEIGHT);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(0.3, '#228B22');
        gradient.addColorStop(1, '#696969');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.WIDTH, this.HEIGHT);
        
        // Draw road
        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(0, 60, this.WIDTH, 400);
        
        // Draw lane dividers
        this.ctx.strokeStyle = '#ffff00';
        this.ctx.lineWidth = 3;
        this.ctx.setLineDash([15, 15]);
        for (let i = 1; i < Traffic.lanes.length; i++) {
            const y = (Traffic.lanes[i-1].y + Traffic.lanes[i].y) / 2;
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.WIDTH, y);
            this.ctx.stroke();
        }
        this.ctx.setLineDash([]);
        
        // Draw game elements
        Traffic.draw(this.ctx);
        Player.draw(this.ctx);
        
        // Draw UI
        this.drawUI();
    },

    drawUI() {
        // Level indicator
        const levelProgress = (GameState.score % 150) / 150;
        const barWidth = 200;
        const barHeight = 15;
        const barX = this.WIDTH/2 - barWidth/2;
        const barY = 10;
        
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(barX - 5, barY - 5, barWidth + 10, barHeight + 10);
        
        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(barX, barY, barWidth, barHeight);
        
        const fillColor = GameState.level === 10 ? '#FFD700' : GameState.level >= 7 ? '#ff4444' : GameState.level >= 4 ? '#ffaa00' : '#00ff00';
        this.ctx.fillStyle = fillColor;
        this.ctx.fillRect(barX, barY, barWidth * levelProgress, barHeight);
        
        this.ctx.fillStyle = '#fff';
        this.ctx.font = '12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`Level ${GameState.level}/10`, this.WIDTH/2, barY + barHeight/2 + 4);
    },

    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    },

    togglePause() {
        GameState.gamePaused = !GameState.gamePaused;
        document.querySelector('button[onclick="togglePause()"]').textContent = 
            GameState.gamePaused ? '▶️ Resume' : '⏸️ Pause';
    },

    toggleAutoCross() {
        GameState.autoCross = !GameState.autoCross;
        document.querySelector('button[onclick="toggleAutoCross()"]').textContent = 
            GameState.autoCross ? '🤖 Auto: ON' : '🎮 Manual';
    },

    resetGame() {
        GameState.reset();
        Player.reset(this.WIDTH, this.HEIGHT);
        Traffic.init();
        GameState.updateScore();
        
        document.getElementById('gameOver').style.display = 'none';
        document.querySelector('button[onclick="togglePause()"]').textContent = '⏸️ Pause';
        document.querySelector('button[onclick="toggleAutoCross()"]').textContent = '🎮 Manual';
        document.querySelector('button[onclick="toggleMusic()"]').textContent = '🎵 Music';
        
        if (GameState.musicEnabled) {
            Audio.createBackgroundMusic();
        }
    }
};

// Global functions for HTML buttons
function resetGame() { Game.resetGame(); }
function togglePause() { Game.togglePause(); }
function toggleAutoCross() { Game.toggleAutoCross(); }
function toggleSound() { 
    GameState.soundEnabled = !GameState.soundEnabled;
    document.querySelector('button[onclick="toggleSound()"]').textContent = 
        GameState.soundEnabled ? '🔊 Sound' : '🔇 Muted';
}
function toggleMusic() { 
    GameState.musicEnabled = !GameState.musicEnabled;
    if (GameState.musicEnabled) {
        Audio.init();
        Audio.createBackgroundMusic();
    }
    document.querySelector('button[onclick="toggleMusic()"]').textContent = 
        GameState.musicEnabled ? '🎵 Music' : '🔇 No Music';
}