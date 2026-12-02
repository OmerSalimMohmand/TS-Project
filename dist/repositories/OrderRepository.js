"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderRepository = void 0;
class OrderRepository {
    orders = [];
    create(order) {
        const newOrder = this.cloneOrder(order);
        this.orders.push(newOrder);
        return this.cloneOrder(newOrder);
    }
    findById(id) {
        const foundOrder = this.orders.find((order) => order.id === id);
        if (!foundOrder)
            return undefined;
        return this.cloneOrder(foundOrder);
    }
    findAll() {
        return this.orders.map((order) => this.cloneOrder(order));
    }
    cloneOrder(order) {
        const clone = {
            ...order,
            items: order.items.map((item) => ({ ...item })),
            createdAt: new Date(order.createdAt.getTime()),
        };
        return clone;
    }
}
exports.OrderRepository = OrderRepository;
//# sourceMappingURL=OrderRepository.js.map