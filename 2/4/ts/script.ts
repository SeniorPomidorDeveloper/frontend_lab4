import { distance } from './distance.js';

const dist1 = distance(0, 0, 3, 4);
const dist2 = distance({ x: 0, y: 0 }, { x: 3, y: 4 });

console.log(dist1, dist2);