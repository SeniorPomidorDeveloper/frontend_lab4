export interface IStrategy<T, R> {
    execute(data: T): R;
}