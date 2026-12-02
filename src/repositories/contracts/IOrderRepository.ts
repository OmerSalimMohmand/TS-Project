import type { Order } from "../../domain/Order";
import type { IBaseRepository } from "./IBaseRepository";

export interface IOrderRepository extends IBaseRepository<Order> {}
