import type { Product } from "../../domain/Product";
import type { IError } from "../../types/IError";
import {
  createSuccessResult,
  createErrorResult,
  type Result,
} from "../../types/Result";

export class ProductValidator {
  public static validateCreate(product: Product): Result<Product> {
    const nameError = this.validateName(product.name);
    if (nameError) return createErrorResult(nameError);

    const priceError = this.validatePrice(product.price);
    if (priceError) return createErrorResult(priceError);

    const stockError = this.validateStock(product.stock);
    if (stockError) return createErrorResult(stockError);

    return createSuccessResult(product);
  }

  public static validateUpdate(
    changes: Partial<Omit<Product, "id">>,
  ): Result<Partial<Omit<Product, "id">>> {
    if (changes.name !== undefined) {
      const nameError = this.validateName(changes.name);
      if (nameError) return createErrorResult(nameError);
    }
    if (changes.price !== undefined) {
      const priceError = this.validatePrice(changes.price);
      if (priceError) return createErrorResult(priceError);
    }

    if (changes.stock !== undefined) {
      const stockError = this.validateStock(changes.stock);
      if (stockError) return createErrorResult(stockError);
    }

    return createSuccessResult(changes);
  }

  private static validateName(name: string): IError | undefined {
    if (name.trim().length === 0) {
      return {
        code: "INVALID_DATA",
        message: "Product name cannot be empty or whitespace",
      };
    }
    return undefined;
  }

  private static validatePrice(price: number): IError | undefined {
    if (price < 0) {
      return {
        code: "INVALID_DATA",
        message: "Product price cannot be negative",
      };
    }
    return undefined;
  }

  private static validateStock(stock: number): IError | undefined {
    if (stock < 0) {
      return {
        code: "INVALID_DATA",
        message: "Product stock cannot be negative",
      };
    }
    return undefined;
  }
}
