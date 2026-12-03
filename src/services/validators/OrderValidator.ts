import type { Order } from "@/domain/Order";
import type { IError } from "@/types/IError";
import type { Result } from "@/types/Result";
import { createErrorResult, createSuccessResult } from "../../types/Result";

export class OrderValidator {
  public static validateCreate(order: Order): Result<Order> {
    if (order.items.length === 0) {
      const error: IError = {
        code: "INVALID_DATA",
        message: "An order must contain at least one item",
      };
      return createErrorResult(error);
    }

    for (const item of order.items) {
      if (item.quantity <= 0) {
        const error: IError = {
          code: "INVALID_DATA",
          message: `item ${item.productId} quantity must be greater than zero`,
        };
        return createErrorResult(error);
      }

      if (item.unitPrice < 0) {
        const error: IError = {
          code: "INVALID_DATA",
          message: `item ${item.productId} unit price must be non-negative`,
        };
        return createErrorResult(error);
      }
    }

    return createSuccessResult(order);
  }
}


// Note:
// TypeScript path aliases (@/) are supported by the TypeScript compiler
// for module resolution, but they are not automatically rewritten in the
// emitted JavaScript.
//
// Therefore, type-only imports can use @/ because they are erased during
// compilation. However, regular imports must use relative paths so that
// Node.js can resolve them at runtime.
//
// If we want to use @/ aliases for regular imports as well, we can introduce
// a build-time tool such as tsc-alias to rewrite the aliases in the
// compiled JavaScript.
