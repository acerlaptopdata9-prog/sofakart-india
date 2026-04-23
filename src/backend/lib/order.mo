import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import OrderTypes "../types/order";
import CommonTypes "../types/common";
import ProductTypes "../types/product";
import CartTypes "../types/cart";
import CartLib "../lib/cart";

module {
  public type SalesAnalytics = {
    totalOrders : Nat;
    totalRevenueInr : Nat;
    ordersByStatus : [(OrderTypes.OrderStatus, Nat)];
    topProducts : [(CommonTypes.ProductId, Nat)];
  };

  public func createOrder(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    nextId : Nat,
    userId : CommonTypes.UserId,
    input : OrderTypes.OrderInput,
    products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
    promoCodes : Map.Map<Text, CartTypes.PromoCode>,
  ) : ?OrderTypes.Order {
    // Resolve order items from products, verify availability
    let resolvedItems = List.empty<OrderTypes.OrderItem>();
    var subtotal : Nat = 0;

    for (itemInput in input.items.vals()) {
      switch (products.get(itemInput.productId)) {
        case null return null; // product not found
        case (?product) {
          if (product.stockCount < itemInput.quantity) return null; // insufficient stock
          let item : OrderTypes.OrderItem = {
            productId = itemInput.productId;
            productName = product.name;
            priceInr = product.priceInr;
            quantity = itemInput.quantity;
          };
          resolvedItems.add(item);
          subtotal += product.priceInr * itemInput.quantity;
        };
      };
    };

    if (resolvedItems.isEmpty()) return null;

    // Apply promo code
    var discountInr : Nat = 0;
    switch (input.promoCode) {
      case null {};
      case (?code) {
        switch (CartLib.validatePromoCode(promoCodes, code, subtotal)) {
          case (#valid { discountInr = d; discountPercent = _ }) { discountInr := d };
          case (#invalid _) {};
        };
      };
    };

    // Free delivery over ₹50,000, else ₹499
    let deliveryChargeInr : Nat = if (subtotal >= 50000) 0 else 499;
    let totalInr : Nat = subtotal - discountInr + deliveryChargeInr;

    let now = Time.now();
    let statusEntry : OrderTypes.OrderStatusEntry = {
      status = #processing;
      timestamp = now;
      note = ?"Order placed successfully";
    };

    let order : OrderTypes.Order = {
      id = nextId;
      userId;
      items = resolvedItems.toArray();
      deliveryAddress = input.deliveryAddress;
      paymentMethod = input.paymentMethod;
      subtotalInr = subtotal;
      discountInr;
      deliveryChargeInr;
      totalInr;
      promoCode = input.promoCode;
      status = #processing;
      statusHistory = [statusEntry];
      createdAt = now;
      updatedAt = now;
    };

    // Decrement stock for each item
    for (item in order.items.vals()) {
      switch (products.get(item.productId)) {
        case null {};
        case (?product) {
          if (product.stockCount >= item.quantity) {
            let newStock : Nat = (product.stockCount.toInt() - item.quantity.toInt()).toNat();
            products.add(item.productId, { product with stockCount = newStock; updatedAt = now });
          };
        };
      };
    };

    orders.add(nextId, order);
    ?order;
  };

  public func getOrder(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    id : CommonTypes.OrderId,
  ) : ?OrderTypes.Order {
    orders.get(id);
  };

  public func getUserOrders(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    userId : CommonTypes.UserId,
  ) : [OrderTypes.Order] {
    let result = List.fromIter<OrderTypes.Order>(
      orders.values().filter(func(o : OrderTypes.Order) : Bool { o.userId == userId })
    );
    result.toArray();
  };

  public func getAllOrders(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  ) : [OrderTypes.Order] {
    List.fromIter<OrderTypes.Order>(orders.values()).toArray();
  };

  public func updateOrderStatus(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    id : CommonTypes.OrderId,
    status : OrderTypes.OrderStatus,
    note : ?Text,
  ) : ?OrderTypes.Order {
    switch (orders.get(id)) {
      case null null;
      case (?order) {
        let now = Time.now();
        let newEntry : OrderTypes.OrderStatusEntry = { status; timestamp = now; note };
        let newHistory = order.statusHistory.concat([newEntry]);
        let updated : OrderTypes.Order = { order with status; statusHistory = newHistory; updatedAt = now };
        orders.add(id, updated);
        ?updated;
      };
    };
  };

  public func cancelOrder(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
    id : CommonTypes.OrderId,
    userId : CommonTypes.UserId,
    isAdmin : Bool,
  ) : ?OrderTypes.Order {
    switch (orders.get(id)) {
      case null null;
      case (?order) {
        // Ownership check
        if (not isAdmin and order.userId != userId) return null;
        // Can only cancel processing or confirmed orders
        switch (order.status) {
          case (#processing) {};
          case (#confirmed) {};
          case (_) return null;
        };
        // Restore stock
        let now = Time.now();
        for (item in order.items.vals()) {
          switch (products.get(item.productId)) {
            case null {};
            case (?product) {
              products.add(item.productId, { product with stockCount = product.stockCount + item.quantity; updatedAt = now });
            };
          };
        };
        let cancelEntry : OrderTypes.OrderStatusEntry = {
          status = #cancelled;
          timestamp = now;
          note = ?"Order cancelled";
        };
        let updated : OrderTypes.Order = {
          order with
          status = #cancelled;
          statusHistory = order.statusHistory.concat([cancelEntry]);
          updatedAt = now;
        };
        orders.add(id, updated);
        ?updated;
      };
    };
  };

  public func getSalesAnalytics(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  ) : SalesAnalytics {
    var totalOrders : Nat = 0;
    var totalRevenueInr : Nat = 0;

    var processingCount : Nat = 0;
    var confirmedCount : Nat = 0;
    var shippedCount : Nat = 0;
    var outForDeliveryCount : Nat = 0;
    var deliveredCount : Nat = 0;
    var cancelledCount : Nat = 0;

    let productSalesMap = Map.empty<CommonTypes.ProductId, Nat>();

    for (order in orders.values()) {
      totalOrders += 1;
      if (order.status != #cancelled) {
        totalRevenueInr += order.totalInr;
      };
      switch (order.status) {
        case (#processing) processingCount += 1;
        case (#confirmed) confirmedCount += 1;
        case (#shipped) shippedCount += 1;
        case (#outForDelivery) outForDeliveryCount += 1;
        case (#delivered) deliveredCount += 1;
        case (#cancelled) cancelledCount += 1;
      };
      for (item in order.items.vals()) {
        let prev = switch (productSalesMap.get(item.productId)) {
          case null 0;
          case (?n) n;
        };
        productSalesMap.add(item.productId, prev + item.quantity);
      };
    };

    let ordersByStatus : [(OrderTypes.OrderStatus, Nat)] = [
      (#processing, processingCount),
      (#confirmed, confirmedCount),
      (#shipped, shippedCount),
      (#outForDelivery, outForDeliveryCount),
      (#delivered, deliveredCount),
      (#cancelled, cancelledCount),
    ];

    let topProducts = productSalesMap.toArray().sort(func((_, a), (_, b)) = if (a > b) #less else if (a < b) #greater else #equal);

    {
      totalOrders;
      totalRevenueInr;
      ordersByStatus;
      topProducts;
    };
  };
};
