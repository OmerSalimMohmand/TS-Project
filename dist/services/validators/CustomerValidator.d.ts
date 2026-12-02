import type { Customer } from "../../domain/Customer";
import { type Result } from "../../types/Result";
export declare class CustomerValidator {
    static validateCreate(customer: Customer): Result<Customer>;
    private static validateName;
    private static validateEmail;
}
//# sourceMappingURL=CustomerValidator.d.ts.map