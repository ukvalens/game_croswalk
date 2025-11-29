// Traffic Management
const Traffic = {
    lanes: [
        { y: 80, speed: 1.5, dir: 1, cars: [], color: '#ff4444', minGap: 120, lastSpawn: 0 },
        { y: 130, speed: 2.2, dir: -1, cars: [], color: '#44ff44', minGap: 100, lastSpawn: 0 },
        { y: 180, speed: 1.8, dir: 1, cars: [], color: '#4444ff', minGap: 140, lastSpawn: 0 },
        { y: 230, speed: 2.5, dir: -1, cars: [], color: '#ffff44', minGap: 90, lastSpawn: 0 },
        { y: 280, speed: 2.0, dir: 1, cars: [], color: '#ff44ff', minGap: 130, lastSpawn: 0 },
        { y: 330, speed: 2.8, dir: -1, cars: [], color: '#44ffff', minGap: 85, lastSpawn: 0 },
        { y: 380, speed: 2.3, dir: 1, cars: [], color: '#ff8844', minGap: 110, lastSpawn: 0 },
        { y: 430, speed: 3.0, dir: -1, cars: [], color: '#8844ff', minGap: 80, lastSpawn: 0 }
    ],

    init() {
        this.lanes.forEach((lane, laneIndex) => {
            lane.cars = [];
            lane.lastSpawn = 0;
            
            const initialCars = 2;
            for (let i = 0; i < initialCars; i++) {
                const spacing = 600 / initialCars;
                const carWidth = 50 + Math.random() * 20;
                
                lane.cars.push({
                    x: lane.dir === 1 ? (i * spacing) - carWidth : 600 - (i * spacing),
                    width: carWidth,
                    height: 25,
                    type: Math.random() > 0.85 ? 'truck' : 'car',
                    id: Date.now() + i + laneIndex
                });
            }
        });
    },

    spawnNewCar(lane) {
        const carWidth = 50 + Math.random() * 20;
        const newCar = {
            x: lane.dir === 1 ? -carWidth - 50 : 600 + 50,
            width: carWidth,
            height: 25,
            type: Math.random() > 0.85 ? 'truck' : 'car',
            id: Date.now() + Math.random()
        };
        
        const canSpawn = !lane.cars.some(car => {
            const distance = lane.dir === 1 ? 
                Math.abs(newCar.x - car.x) : 
                Math.abs(newCar.x - car.x);
            return distance < lane.minGap;
        });
        
        if (canSpawn && GameState.frameCount - lane.lastSpawn > lane.minGap / lane.speed) {
            lane.cars.push(newCar);
            lane.lastSpawn = GameState.frameCount;
        }
    },

    update() {
        this.lanes.forEach(lane => {
            lane.cars.forEach((car, index) => {
                car.x += lane.speed * lane.dir * (1 + GameState.level * 0.05);
            });
            
            lane.cars = lane.cars.filter(car => {
                if (lane.dir === 1) {
                    return car.x < 700;
                } else {
                    return car.x + car.width > -100;
                }
            });
            
            if (lane.cars.length < 4) {
                this.spawnNewCar(lane);
            }
        });
    },

    draw(ctx) {
        this.lanes.forEach(lane => {
            lane.cars.forEach(car => {
                // Car shadow
                ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
                ctx.fillRect(car.x + 2, lane.y + car.height, car.width - 2, 3);
                
                // Car body with gradient
                const gradient = ctx.createLinearGradient(car.x, lane.y, car.x, lane.y + car.height);
                gradient.addColorStop(0, lane.color);
                gradient.addColorStop(1, this.darkenColor(lane.color, 0.3));
                ctx.fillStyle = gradient;
                
                if (car.type === 'truck') {
                    ctx.fillRect(car.x, lane.y - 5, car.width * 0.4, car.height + 10);
                    ctx.fillRect(car.x + car.width * 0.4, lane.y, car.width * 0.6, car.height);
                } else if (car.type === 'bus') {
                    ctx.fillRect(car.x, lane.y - 3, car.width, car.height + 6);
                    ctx.fillStyle = '#87CEEB';
                    for (let i = 0; i < 4; i++) {
                        ctx.fillRect(car.x + 10 + (i * 15), lane.y, 12, 8);
                    }
                    ctx.fillStyle = gradient;
                } else {
                    ctx.beginPath();
                    ctx.roundRect(car.x, lane.y, car.width, car.height, 3);
                    ctx.fill();
                }
                
                // Headlights/Taillights
                ctx.fillStyle = lane.dir === 1 ? '#FFFF99' : '#FF4444';
                if (lane.dir === 1) {
                    ctx.fillRect(car.x + car.width - 3, lane.y + 5, 2, 8);
                } else {
                    ctx.fillRect(car.x + 1, lane.y + 5, 2, 8);
                }
                
                // Wheels
                ctx.fillStyle = '#222';
                ctx.beginPath();
                ctx.arc(car.x + 12, lane.y + car.height + 2, 6, 0, Math.PI * 2);
                ctx.arc(car.x + car.width - 12, lane.y + car.height + 2, 6, 0, Math.PI * 2);
                ctx.fill();
            });
        });
    },

    darkenColor(color, factor) {
        if (color.startsWith('#')) {
            const r = parseInt(color.slice(1, 3), 16);
            const g = parseInt(color.slice(3, 5), 16);
            const b = parseInt(color.slice(5, 7), 16);
            return `rgb(${Math.floor(r * (1 - factor))}, ${Math.floor(g * (1 - factor))}, ${Math.floor(b * (1 - factor))})`;
        }
        return color;
    }
};