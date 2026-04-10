import type { IUser } from './i_user.js';

export class User implements IUser {
    constructor(public name: string, public age: number) {}

    hello(): void {
        console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
    }
}