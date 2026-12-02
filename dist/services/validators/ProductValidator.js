"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductValidator = void 0;
const Result_1 = require("../../types/Result");
class ProductValidator {
    static validateCreate(product) {
        const nameError = this.validateName(product.name);
        if (nameError)
            return (0, Result_1.createErrorResult)(nameError);
        const priceError = this.validatePrice(product.price);
        if (priceError)
            return (0, Result_1.createErrorResult)(priceError);
        const stockError = this.validateStock(product.stock);
        if (stockError)
            return (0, Result_1.createErrorResult)(stockError);
        return (0, Result_1.createSuccessResult)(product);
    }
    static validateUpdate(changes) {
        if (changes.name !== undefined) {
            const nameError = this.validateName(changes.name);
            if (nameError)
                return (0, Result_1.createErrorResult)(nameError);
        }
        if (changes.price !== undefined) {
            const priceError = this.validatePrice(changes.price);
            if (priceError)
                return (0, Result_1.createErrorResult)(priceError);
        }
        if (changes.stock !== undefined) {
            const stockError = this.validateStock(changes.stock);
            if (stockError)
                return (0, Result_1.createErrorResult)(stockError);
        }
        return (0, Result_1.createSuccessResult)(changes);
    }
    static validateName(name) {
        if (name.trim().length === 0) {
            return {
                code: "INVALID_DATA",
                message: "Product name cannot be empty or whitespace",
            };
        }
        return undefined;
    }
    static validatePrice(price) {
        if (price < 0) {
            return {
                code: "INVALID_DATA",
                message: "Product price cannot be negative",
            };
        }
        return undefined;
    }
    static validateStock(stock) {
        if (stock < 0) {
            return {
                code: "INVALID_DATA",
                message: "Product stock cannot be negative",
            };
        }
        return undefined;
    }
}
exports.ProductValidator = ProductValidator;
//# sourceMappingURL=ProductValidator.js.map