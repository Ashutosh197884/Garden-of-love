const W = () => 1920;
const H = () => 1080;
let flowers = [];

function createFlower(x, y, type, delay) {
  return { x, y, type, delay, prog: 0 };
}

flowers.push(createFlower(W() / 2, H() * 0.65, 'lily', 0));

function spawnFlowers() {
  const centerFlower = flowers[0];
  flowers.length = 0;
  flowers.push(centerFlower); // keep the bud
  
  const cx = W() / 2, cy = H() * 0.65;
  const heartCount = 70;
  const scale = Math.min(W(), H()) * 0.018; 
  
  for (let i = 0; i < heartCount; i++) {
    const t = (i / heartCount) * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
    
    const x = cx + hx * scale;
    const y = cy + hy * scale - (H() * 0.1); 
    
    if (x > 0 && x < W() && y > 0 && y < H()) {
      const type = ['lily', 'rose-red', 'rose-pink', 'tulip-purple'][Math.floor(Math.random() * 4)];
      const dist = Math.hypot(x - cx, y - cy);
      flowers.push(createFlower(x, Math.min(y, H() * 0.85), type, 0.5 + dist * 0.005 + Math.random() * 0.2));
    }
  }

  for (let i = 0; i < 20; i++) {
    const x = Math.random() * W();
    const y = H() * 0.68 + Math.random() * H() * 0.22;
    const type = ['daisy', 'lavender', 'tulip-yellow'][Math.floor(Math.random() * 3)];
    flowers.push(createFlower(x, Math.min(y, H() * 0.9), type, 2 + Math.random() * 2));
  }
}

try {
  spawnFlowers();
  console.log('Flowers generated:', flowers.length);
  const NaNs = flowers.filter(f => isNaN(f.x) || isNaN(f.y) || isNaN(f.delay));
  console.log('NaN count:', NaNs.length);
  if (NaNs.length > 0) console.log(NaNs[0]);
} catch (e) {
  console.error(e);
}
