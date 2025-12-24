export interface IRepository<T> {
    create(data: any): Promise<T>;
    findById(id: string): Promise<T | null>;
    findAll(filter?: any): Promise<T[]>;
    update(id: string, data: any): Promise<T>;
    delete(id: string): Promise<boolean>;
}

export abstract class BaseRepository<T> implements IRepository<T> {
    // We can't easily generalize the Prisma Delegate type without complex generics,
    // so we will enforce the method signatures here.

    abstract create(data: any): Promise<T>;
    abstract findById(id: string): Promise<T | null>;
    abstract findAll(filter?: any): Promise<T[]>;
    abstract update(id: string, data: any): Promise<T>;
    abstract delete(id: string): Promise<boolean>;
}
