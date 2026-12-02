import type { IError } from "../types/IError";
import type { Customer } from "../domain/Customer";
import type { ICustomerRepository } from "../repositories/contracts/ICustomerRepository";
import {
  createErrorResult,
  createSuccessResult,
  type Result,
} from "../types/Result";
import { CustomerValidator } from "./validators/CustomerValidator";

export class CustomerService {
  constructor(private repository: ICustomerRepository) {}

  public addCustomer(customer: Customer): Result<Customer> {
    const validationResponse = CustomerValidator.validateCreate(customer);
    if (!validationResponse.success) return validationResponse;

    const newCustomer = this.repository.create(customer);
    return createSuccessResult(newCustomer);
  }

  public getCustomerById(id: number): Result<Customer> {
    const foundCustomer = this.repository.findById(id);
    if (!foundCustomer) {
      const error: IError = {
        code: "NOT_FOUND",
        message: `Unable to find a customer with the id ${id}`,
      };
      return createErrorResult(error);
    }

    return createSuccessResult(foundCustomer);
  }
}
