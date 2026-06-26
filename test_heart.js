const fs = require('fs');

let points = [];
for (let i = 0; i < 10000; i++) {
  const x = (Math.random() - 0.5) * 3;
  const y = (Math.random() - 0.5) * 3;
  
  if (Math.pow(x*x + y*y - 1, 3) - x*x * Math.pow(y, 3) <= 0) {
    points.push({x, y});
  }
}

console.log('Points inside heart:', points.length);
