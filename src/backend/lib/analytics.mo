import Map "mo:core/Map";
import List "mo:core/List";
import Int "mo:core/Int";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import OrderTypes "../types/order";
import ProductTypes "../types/product";
import AnalyticsTypes "../types/analytics";
import CartTypes "../types/cart";

module {
  // One month in nanoseconds (30 * 24 * 60 * 60 * 1_000_000_000)
  let monthNs : Int = 2_592_000_000_000_000;

  public func getSalesStats(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    _products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
  ) : AnalyticsTypes.SalesStats {
    let now = Time.now();
    let monthAgo = now - monthNs;

    var totalOrders : Nat = 0;
    var totalRevenueInr : Nat = 0;
    var ordersThisMonth : Nat = 0;
    var revenueThisMonthInr : Nat = 0;

    // Track revenue per product
    let productRevMap = Map.empty<CommonTypes.ProductId, { revenue : Nat; units : Nat; name : Text }>();

    for ((_, order) in orders.entries()) {
      if (order.status != #cancelled) {
        totalOrders += 1;
        totalRevenueInr += order.totalInr;

        if (order.createdAt >= monthAgo) {
          ordersThisMonth += 1;
          revenueThisMonthInr += order.totalInr;
        };

        for (item in order.items.values()) {
          let existing = productRevMap.get(item.productId);
          let revenue = item.priceInr * item.quantity;
          switch (existing) {
            case (?e) {
              productRevMap.add(item.productId, { revenue = e.revenue + revenue; units = e.units + item.quantity; name = item.productName });
            };
            case null {
              productRevMap.add(item.productId, { revenue; units = item.quantity; name = item.productName });
            };
          };
        };
      };
    };

    // Build top products sorted by revenue (top 5)
    let productEntries = List.fromIter<(CommonTypes.ProductId, { revenue : Nat; units : Nat; name : Text })>(productRevMap.entries());
    let sortedEntries = productEntries.sort(
      func((_, a), (_, b)) {
        if (a.revenue > b.revenue) #less
        else if (a.revenue < b.revenue) #greater
        else #equal;
      }
    );

    let top5 = sortedEntries.values().take(5);
    let topProducts = List.fromIter<AnalyticsTypes.ProductStat>(
      top5.map(
        func((pid, info)) : AnalyticsTypes.ProductStat {
          { productId = pid; productName = info.name; unitsSold = info.units; revenueInr = info.revenue };
        }
      )
    ).toArray();

    let avgOrderValueInr = if (totalOrders == 0) 0 else totalRevenueInr / totalOrders;

    {
      totalOrders;
      totalRevenueInr;
      ordersThisMonth;
      revenueThisMonthInr;
      avgOrderValueInr;
      topProducts;
    };
  };

  public func getLowStockAlerts(
    products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
    threshold : Nat,
  ) : [AnalyticsTypes.InventoryAlert] {
    let alerts = List.empty<AnalyticsTypes.InventoryAlert>();
    for ((_, product) in products.entries()) {
      if (product.stockCount < threshold) {
        alerts.add({ productId = product.id; productName = product.name; stockCount = product.stockCount });
      };
    };
    alerts.toArray();
  };

  public func getRevenueByMonth(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  ) : [AnalyticsTypes.MonthlyRevenue] {
    // Bucket orders into year/month using nanosecond timestamps
    // 1 second = 1_000_000_000 ns, 1 day = 86_400_000_000_000 ns
    let secondNs : Int = 1_000_000_000;
    let _dayNs : Int = 86_400 * secondNs;
    // Approximate: use Unix epoch month bucketing via integer division
    // Days per month ≈ 30.44
    let _avgDayPerMonthNs : Int = 2_629_800 * secondNs; // 30.4375 * 86400 s

    // Map from (year*12 + month-1) → {revenue, count}
    let buckets = Map.empty<Int, { revenue : Nat; count : Nat; year : Int; month : Int }>();

    for ((_, order) in orders.entries()) {
      if (order.status != #cancelled) {
        // Convert nanoseconds to approximate months since epoch
        let secondsSinceEpoch = order.createdAt / secondNs;
        let daysSinceEpoch = secondsSinceEpoch / 86_400;
        // Jan 1 1970 is a Thursday; months are approximated
        // Use a simple formula: months since epoch ≈ days / 30.4375
        // We compute year and month from days since epoch (approximate)
        let approxYear : Int = 1970 + daysSinceEpoch / 365;
        let approxDayInYear : Int = daysSinceEpoch - (approxYear - 1970) * 365;
        let approxMonth : Int = approxDayInYear / 30 + 1;
        let clampedMonth : Int = if (approxMonth < 1) 1 else if (approxMonth > 12) 12 else approxMonth;
        let bucketKey : Int = approxYear * 100 + clampedMonth;

        let existing = buckets.get(bucketKey);
        switch (existing) {
          case (?b) {
            buckets.add(bucketKey, { revenue = b.revenue + order.totalInr; count = b.count + 1; year = b.year; month = b.month });
          };
          case null {
            buckets.add(bucketKey, { revenue = order.totalInr; count = 1; year = approxYear; month = clampedMonth });
          };
        };
      };
    };

    // Sort by key (year*100+month) and take last 12
    let entries = List.fromIter<(Int, { revenue : Nat; count : Nat; year : Int; month : Int })>(buckets.entries());
    let sorted = entries.sort(func((a, _), (b, _)) { Int.compare(a, b) });
    let last12 = sorted.toArray();
    let startIdx : Nat = if (last12.size() > 12) last12.size() - 12 else 0;
    last12.sliceToArray(startIdx, last12.size()).map(
      func((_, b)) : AnalyticsTypes.MonthlyRevenue {
        { year = b.year; month = b.month; revenueInr = b.revenue; orderCount = b.count };
      }
    );
  };

  public func getOrderStatusBreakdown(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  ) : AnalyticsTypes.OrderStatusBreakdown {
    var processing : Nat = 0;
    var confirmed : Nat = 0;
    var shipped : Nat = 0;
    var outForDelivery : Nat = 0;
    var delivered : Nat = 0;
    var cancelled : Nat = 0;

    for ((_, order) in orders.entries()) {
      switch (order.status) {
        case (#processing) { processing += 1 };
        case (#confirmed) { confirmed += 1 };
        case (#shipped) { shipped += 1 };
        case (#outForDelivery) { outForDelivery += 1 };
        case (#delivered) { delivered += 1 };
        case (#cancelled) { cancelled += 1 };
      };
    };

    { processing; confirmed; shipped; outForDelivery; delivered; cancelled };
  };

  public func getCustomerSummaries(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  ) : [AnalyticsTypes.CustomerSummary] {
    // Aggregate per-user stats
    let userMap = Map.empty<CommonTypes.UserId, { orderCount : Nat; totalSpent : Nat; lastOrderAt : CommonTypes.Timestamp }>();

    for ((_, order) in orders.entries()) {
      let existing = userMap.get(order.userId);
      switch (existing) {
        case (?u) {
          let lastAt = if (order.createdAt > u.lastOrderAt) order.createdAt else u.lastOrderAt;
          let spent = if (order.status != #cancelled) u.totalSpent + order.totalInr else u.totalSpent;
          userMap.add(order.userId, { orderCount = u.orderCount + 1; totalSpent = spent; lastOrderAt = lastAt });
        };
        case null {
          let spent = if (order.status != #cancelled) order.totalInr else 0;
          userMap.add(order.userId, { orderCount = 1; totalSpent = spent; lastOrderAt = order.createdAt });
        };
      };
    };

    List.fromIter<AnalyticsTypes.CustomerSummary>(
      userMap.entries().map(
        func((uid, info)) : AnalyticsTypes.CustomerSummary {
          { userId = uid; orderCount = info.orderCount; totalSpentInr = info.totalSpent; lastOrderAt = info.lastOrderAt };
        }
      )
    ).toArray();
  };

  public func getOrdersByCustomer(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    userId : CommonTypes.UserId,
  ) : [OrderTypes.Order] {
    List.fromIter<OrderTypes.Order>(
      orders.values().filter(func(o) { o.userId == userId })
    ).toArray();
  };

  public func createPromoCode(
    promoCodes : Map.Map<Text, CartTypes.PromoCode>,
    input : AnalyticsTypes.PromoCodeInput,
  ) : CartTypes.PromoCode {
    let promo : CartTypes.PromoCode = {
      code = input.code;
      discountPercent = input.discountPercent;
      maxDiscountInr = input.maxDiscountInr;
      minOrderInr = input.minOrderInr;
      expiresAt = input.expiresAt;
      isActive = true;
    };
    promoCodes.add(input.code, promo);
    promo;
  };

  public func deactivatePromoCode(
    promoCodes : Map.Map<Text, CartTypes.PromoCode>,
    code : Text,
  ) : Bool {
    switch (promoCodes.get(code)) {
      case (?promo) {
        promoCodes.add(code, { promo with isActive = false });
        true;
      };
      case null { false };
    };
  };

  public func listPromoCodes(
    promoCodes : Map.Map<Text, CartTypes.PromoCode>,
  ) : [CartTypes.PromoCode] {
    List.fromIter<CartTypes.PromoCode>(promoCodes.values()).toArray();
  };

  public func adminUpdateOrderStatus(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    id : CommonTypes.OrderId,
    status : OrderTypes.OrderStatus,
    note : ?Text,
  ) : ?OrderTypes.Order {
    switch (orders.get(id)) {
      case (?order) {
        let now = Time.now();
        let newEntry : OrderTypes.OrderStatusEntry = { status; timestamp = now; note };
        let updated : OrderTypes.Order = {
          order with
          status;
          statusHistory = order.statusHistory.concat([newEntry]);
          updatedAt = now;
        };
        orders.add(id, updated);
        ?updated;
      };
      case null { null };
    };
  };

  public func adminSetProductStock(
    products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
    id : CommonTypes.ProductId,
    newStock : Nat,
  ) : ?ProductTypes.Product {
    switch (products.get(id)) {
      case (?product) {
        let now = Time.now();
        let updated : ProductTypes.Product = { product with stockCount = newStock; updatedAt = now };
        products.add(id, updated);
        ?updated;
      };
      case null { null };
    };
  };
};
