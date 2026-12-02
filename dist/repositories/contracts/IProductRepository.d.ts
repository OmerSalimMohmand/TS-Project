import type { Product } from "../../domain/Product";
import type { IBaseRepository } from "./IBaseRepository";
import type { IUpdatableRepository } from "./IUpdatableRepository";
export interface IProductRepository extends IBaseRepository<Product>, IUpdatableRepository<Product> {
}
//# sourceMappingURL=IProductRepository.d.ts.map