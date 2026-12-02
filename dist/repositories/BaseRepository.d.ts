import type { Entity } from "../domain/Entity";
import type { IBaseRepository } from "./contracts/IBaseRepository";
export declare class BaseRepository<T extends Entity> implements IBaseRepository<T> {
    protected entities: T[];
    create(entity: T): T;
    findById(id: number): T | undefined;
    findAll(): T[];
}
//# sourceMappingURL=BaseRepository.d.ts.map