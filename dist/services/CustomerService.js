"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerService = void 0;
const Result_1 = require("../types/Result");
const CustomerValidator_1 = require("./validators/CustomerValidator");
class CustomerService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    addCustomer(customer) {
        const validationResponse = CustomerValidator_1.CustomerValidator.validateCreate(customer);
        if (!validationResponse.success)
            return validationResponse;
        const newCustomer = this.repository.create(customer);
        return (0, Result_1.createSuccessResult)(newCustomer);
    }
    getCustomerById(id) {
        const foundCustomer = this.repository.findById(id);
        if (!foundCustomer) {
            const error = {
                code: "NOT_FOUND",
                message: `Unable to find a customer with the id ${id}`,
            };
            return (0, Result_1.createErrorResult)(error);
        }
        return (0, Result_1.createSuccessResult)(foundCustomer);
    }
}
exports.CustomerService = CustomerService;
//# sourceMappingURL=CustomerService.js.map