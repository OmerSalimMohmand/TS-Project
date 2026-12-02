"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerValidator = void 0;
const Result_1 = require("../../types/Result");
class CustomerValidator {
    static validateCreate(customer) {
        const nameError = this.validateName(customer.name);
        if (nameError)
            return (0, Result_1.createErrorResult)(nameError);
        const emailError = this.validateEmail(customer.email);
        if (emailError)
            return (0, Result_1.createErrorResult)(emailError);
        return (0, Result_1.createSuccessResult)(customer);
    }
    static validateName(name) {
        if (name.trim().length === 0)
            return {
                code: "INVALID_DATA",
                message: "Customer name cannot be empty or whitespace",
            };
        return undefined;
    }
    static validateEmail(email) {
        if (email.trim().length === 0)
            return {
                code: "INVALID_DATA",
                message: "Customer email cannot be empty or whitespace",
            };
        return undefined;
    }
}
exports.CustomerValidator = CustomerValidator;
//# sourceMappingURL=CustomerValidator.js.map