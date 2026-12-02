export interface IBaseRepository<T> {
    create(entity: T): T;
    findById(id: number): T | undefined;
    findAll(): T[];
}
//# sourceMappingURL=IBaseRepository.d.ts.map