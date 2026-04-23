import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import OrderTypes "../types/order";
import ProductTypes "../types/product";
import CartTypes "../types/cart";
import AnalyticsTypes "../types/analytics";
import AnalyticsLib "../lib/analytics";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
  promoCodes : Map.Map<Text, CartTypes.PromoCode>,
) {
  // ── Sales Analytics ────────────────────────────────────────────────────────

  /// Returns overall sales stats: total revenue (INR), total orders, avg order value, top 5 products
  public query ({ caller }) func adminGetSalesStats() : async AnalyticsTypes.SalesStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can access sales analytics");
    };
    AnalyticsLib.getSalesStats(orders, products);
  };

  /// Returns revenue and order count grouped by month for the last 12 months
  public query ({ caller }) func adminGetRevenueByMonth() : async [AnalyticsTypes.MonthlyRevenue] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can access revenue analytics");
    };
    AnalyticsLib.getRevenueByMonth(orders);
  };

  /// Returns a breakdown of order counts by status
  public query ({ caller }) func adminGetOrderStatusBreakdown() : async AnalyticsTypes.OrderStatusBreakdown {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can access order status breakdown");
    };
    AnalyticsLib.getOrderStatusBreakdown(orders);
  };

  // ── Order Management ───────────────────────────────────────────────────────

  /// Returns all orders (admin view)
  public query ({ caller }) func adminListAllOrders() : async [OrderTypes.Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list all orders");
    };
    orders.toArray().map(func((_, o) : (CommonTypes.OrderId, OrderTypes.Order)) : OrderTypes.Order { o });
  };

  /// Returns orders filtered by status
  public query ({ caller }) func adminListOrdersByStatus(status : OrderTypes.OrderStatus) : async [OrderTypes.Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can filter orders by status");
    };
    orders.toArray()
      .filter(func((_, o) : (CommonTypes.OrderId, OrderTypes.Order)) : Bool { o.status == status })
      .map(func((_, o) : (CommonTypes.OrderId, OrderTypes.Order)) : OrderTypes.Order { o });
  };

  /// Updates the status of an order and appends a status history entry with optional note
  public shared ({ caller }) func adminChangeOrderStatus(
    id : CommonTypes.OrderId,
    status : OrderTypes.OrderStatus,
    note : ?Text,
  ) : async ?OrderTypes.Order {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    AnalyticsLib.adminUpdateOrderStatus(orders, id, status, note);
  };

  /// Bulk-update multiple orders to a given status
  public shared ({ caller }) func adminBulkUpdateOrderStatus(
    ids : [CommonTypes.OrderId],
    status : OrderTypes.OrderStatus,
    note : ?Text,
  ) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can bulk update order status");
    };
    var updated : Nat = 0;
    for (id in ids.values()) {
      switch (AnalyticsLib.adminUpdateOrderStatus(orders, id, status, note)) {
        case (?_) { updated += 1 };
        case null {};
      };
    };
    updated;
  };

  // ── Inventory Management ───────────────────────────────────────────────────

  /// Returns all products with their current stock counts
  public query ({ caller }) func adminListInventory() : async [ProductTypes.Product] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view inventory");
    };
    products.toArray().map(func((_, p) : (CommonTypes.ProductId, ProductTypes.Product)) : ProductTypes.Product { p });
  };

  /// Updates the stock count for a product
  public shared ({ caller }) func adminSetStock(id : CommonTypes.ProductId, newStock : Nat) : async ?ProductTypes.Product {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update stock");
    };
    AnalyticsLib.adminSetProductStock(products, id, newStock);
  };

  /// Returns products with stock below the low-stock threshold (default: 5 units)
  public query ({ caller }) func adminGetLowStockAlerts(threshold : Nat) : async [AnalyticsTypes.InventoryAlert] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view low-stock alerts");
    };
    let t = if (threshold == 0) 5 else threshold;
    AnalyticsLib.getLowStockAlerts(products, t);
  };

  // ── Customer Management ────────────────────────────────────────────────────

  /// Returns a summary of all customers who have placed at least one order
  public query ({ caller }) func adminGetCustomerSummaries() : async [AnalyticsTypes.CustomerSummary] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view customer summaries");
    };
    AnalyticsLib.getCustomerSummaries(orders);
  };

  /// Returns full order history for a specific customer
  public query ({ caller }) func adminGetCustomerOrders(userId : CommonTypes.UserId) : async [OrderTypes.Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view customer order history");
    };
    AnalyticsLib.getOrdersByCustomer(orders, userId);
  };

  // ── Promo Code Management ──────────────────────────────────────────────────

  /// Creates a new promo code (active by default)
  public shared ({ caller }) func adminCreatePromoCode(input : AnalyticsTypes.PromoCodeInput) : async CartTypes.PromoCode {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create promo codes");
    };
    AnalyticsLib.createPromoCode(promoCodes, input);
  };

  /// Deactivates an existing promo code
  public shared ({ caller }) func adminDeactivatePromoCode(code : Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can deactivate promo codes");
    };
    AnalyticsLib.deactivatePromoCode(promoCodes, code);
  };

  /// Lists all promo codes (active and inactive)
  public query ({ caller }) func adminListPromoCodes() : async [CartTypes.PromoCode] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list promo codes");
    };
    AnalyticsLib.listPromoCodes(promoCodes);
  };
};
