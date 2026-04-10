import {GenericAdapter} from './adapter.js';
import type { IStrategy } from './strategy.js';
import type { IObserver, ISubject } from './observer.js';

const oldParser = { getCsv: () => "a,b,c" };
const adaptFunc = (parser: { getCsv: () => string }) => parser.getCsv().split(',');
const adapter = new GenericAdapter(oldParser, adaptFunc);
console.log(adapter.getData());

class Context<T, R> {
    constructor(private strategy: IStrategy<T, R>) {}

    setStrategy(strategy: IStrategy<T, R>): void {
        this.strategy = strategy;
    }

    run(data: T): R {
        return this.strategy.execute(data);
    }
}

class NumberSortStrategy implements IStrategy<number[], number[]> {
    execute(data: number[]): number[] {
        return [...data].sort((a,b) => a - b);
    }
}

class StringToLengthStrategy implements IStrategy<string, number> {
    execute(data: string): number {
        return data.length;
    }
}

const numContext = new Context<number[], number[]>(new NumberSortStrategy());
console.log(numContext.run([3,1,2]));

const strContext = new Context<string, number>(new StringToLengthStrategy());
console.log(strContext.run("hello"));

class Subject<T> implements ISubject<T> {
    private observers: IObserver<T>[] = [];

    attach(observer: IObserver<T>): void {
        if (this.observers.indexOf(observer) === -1) {
            this.observers.push(observer);
        }
    }

    detach(observer: IObserver<T>): void {
        const index = this.observers.indexOf(observer);
        if (index !== -1) {
            this.observers.splice(index, 1);
        }
    }

    notify(data: T): void {
        for (const observer of this.observers) {
            observer.update(data);
        }
    }
}

class TempDisplay implements IObserver<number> {
    update(temp: number): void {
        console.log(`Temperature updated: ${temp}°C`);
    }
}

class MessageDisplay implements IObserver<string> {
    update(msg: string): void {
        console.log(`New message: ${msg}`);
    }
}

const tempSubject = new Subject<number>();
tempSubject.attach(new TempDisplay());
tempSubject.notify(25);

const msgSubject = new Subject<string>();
msgSubject.attach(new MessageDisplay());
msgSubject.notify("Hello");