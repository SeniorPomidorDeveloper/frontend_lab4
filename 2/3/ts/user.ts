import type { TUser } from './t_user.js';

export class User implements TUser {
    constructor(public name: string, public age: number) {}

    hello(): void {
        console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
    }
}