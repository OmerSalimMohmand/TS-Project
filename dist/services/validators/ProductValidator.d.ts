import type { Product } from "../../domain/Product";
import { type Result } from "../../types/Result";
export declare class ProductValidator {
    static validateCreate(product: Product): Result<Product>;
    static validateUpdate(changes: Partial<Omit<Product, "id">>): Result<Partial<Omit<Product, "id">>>;
    private static validateName;
    private static validatePrice;
    private static validateStock;
}
//# sourceMappingURL=ProductValidator.d.ts.map