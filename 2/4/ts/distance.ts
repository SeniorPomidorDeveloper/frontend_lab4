import type { Point } from './point.js';

export function distance(x1: number, y1: number, x2: number, y2: number): number;
export function distance(p1: Point, p2: Point): number;

export function distance(a: number | Point, b: number | Point, c?: number, d?: number): number {
    if (typeof a === 'number' && typeof b === 'number' && typeof c === 'number' && typeof d === 'number') {
        const x1 = a;
        const y1 = b;
        const x2 = c;
        const y2 = d;
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    }
    else if (typeof a === 'object' && typeof b === 'object' && c === undefined && d === undefined) {
        const p1 = a as Point;
        const p2 = b as Point;
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
    throw new Error('Invalid arguments');
}