// Player Management
const Player = {
    x: 0,
    y: 0,
    size: 25,
    color: '#0ff',

    init(WIDTH, HEIGHT) {
        this.x = WIDTH / 2 - this.size / 2;
        this.y = HEIGHT - this.size - 20;
    },

    reset(WIDTH, HEIGHT) {
        this.x = WIDTH / 2 - this.size / 2;
        this.y = HEIGHT - this.size - 20;
        this.color = '#0ff';
    },

    draw(ctx) {
        if (GameState.invulnerable && Math.floor(Date.now() / 100) % 2) {
            ctx.globalAlpha = 0.5;
        }
        
        // Player shadow for depth
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.ellipse(this.x + this.size/2, this.y + this.size + 3, this.size/2, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw person sprite
        const centerX = this.x + this.size/2;
        const centerY = this.y + this.size/2;
        
        // Head
        ctx.fillStyle = '#ffdbac';
        ctx.beginPath();
        ctx.arc(centerX, this.y + 6, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // Body
        ctx.fillStyle = this.color;
        ctx.fillRect(centerX - 4, this.y + 10, 8, 10);
        
        // Arms
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX - 4, this.y + 12);
        ctx.lineTo(centerX - 8, this.y + 16);
        ctx.moveTo(centerX + 4, this.y + 12);
        ctx.lineTo(centerX + 8, this.y + 16);
        ctx.stroke();
        
        // Legs
        ctx.beginPath();
        ctx.moveTo(centerX - 2, this.y + 20);
        ctx.lineTo(centerX - 4, this.y + this.size);
        ctx.moveTo(centerX + 2, this.y + 20);
        ctx.lineTo(centerX + 4, this.y + this.size);
        ctx.stroke();
        
        // Eyes
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(centerX - 2, this.y + 5, 1, 0, Math.PI * 2);
        ctx.arc(centerX + 2, this.y + 5, 1, 0, Math.PI * 2);
        ctx.fill();
        
        // Position indicator line
        ctx.strokeStyle = 'rgba(0, 255, 255, 0.5)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(centerX, 0);
        ctx.lineTo(centerX, 600);
        ctx.stroke();
        ctx.setLineDash([]);
        
        ctx.globalAlpha = 1;
    }
};