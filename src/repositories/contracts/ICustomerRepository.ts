import type { Customer } from "../../domain/Customer";
import type { IBaseRepository } from "./IBaseRepository";

export interface ICustomerRepository extends IBaseRepository<Customer> {}
