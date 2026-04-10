interface ITarget<T> {
    getData(): T;
}

export class GenericAdapter<TAdaptee, TTarget> implements ITarget<TTarget> {
    constructor(
        private adaptee: TAdaptee,
        private adaptFunction: (adaptee: TAdaptee) => TTarget
    ) {}

    getData(): TTarget {
        return this.adaptFunction(this.adaptee);
    }
}