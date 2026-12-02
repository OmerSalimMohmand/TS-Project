import type { Customer } from "@/domain/Customer";
import type { IError } from "@/types/IError";
import type { Result } from "@/types/Result";
import {
  createErrorResult,
  createSuccessResult,
} from "../../types/Result";

export class CustomerValidator {
  public static validateCreate(customer: Customer): Result<Customer> {
    const nameError = this.validateName(customer.name);
    if (nameError) return createErrorResult(nameError);

    const emailError = this.validateEmail(customer.email);
    if (emailError) return createErrorResult(emailError);

    return createSuccessResult(customer);
  }

  private static validateName(name: string): IError | undefined {
    if (name.trim().length === 0)
      return {
        code: "INVALID_DATA",
        message: "Customer name cannot be empty or whitespace",
      };
    return undefined;
  }

  private static validateEmail(email: string): IError | undefined {
    if (email.trim().length === 0)
      return {
        code: "INVALID_DATA",
        message: "Customer email cannot be empty or whitespace",
      };
    return undefined;
  }
}
