import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import OrderTypes "../types/order";
import CommonTypes "../types/common";
import ProductTypes "../types/product";
import CartTypes "../types/cart";
import OrderLib "../lib/order";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  nextOrderId : { var value : Nat },
  products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
  promoCodes : Map.Map<Text, CartTypes.PromoCode>,
) {
  // User: place a new order (must be authenticated)
  public shared ({ caller }) func placeOrder(input : OrderTypes.OrderInput) : async ?OrderTypes.Order {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: You must be logged in to place an order");
    };
    let id = nextOrderId.value;
    nextOrderId.value += 1;
    OrderLib.createOrder(orders, id, caller, input, products, promoCodes);
  };

  // User: view own order
  public query ({ caller }) func getMyOrder(id : CommonTypes.OrderId) : async ?OrderTypes.Order {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: You must be logged in to view orders");
    };
    switch (OrderLib.getOrder(orders, id)) {
      case null null;
      case (?order) {
        if (order.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: You can only view your own orders");
        };
        ?order;
      };
    };
  };

  // User: list own orders
  public query ({ caller }) func getMyOrders() : async [OrderTypes.Order] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: You must be logged in to view orders");
    };
    OrderLib.getUserOrders(orders, caller);
  };

  // User: cancel own order
  public shared ({ caller }) func cancelMyOrder(id : CommonTypes.OrderId) : async ?OrderTypes.Order {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: You must be logged in to cancel an order");
    };
    OrderLib.cancelOrder(orders, products, id, caller, false);
  };

  // Admin: list all orders
  public query ({ caller }) func adminListOrders() : async [OrderTypes.Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list all orders");
    };
    OrderLib.getAllOrders(orders);
  };

  // Admin: update order status
  public shared ({ caller }) func adminUpdateOrderStatus(
    id : CommonTypes.OrderId,
    status : OrderTypes.OrderStatus,
    note : ?Text,
  ) : async ?OrderTypes.Order {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    OrderLib.updateOrderStatus(orders, id, status, note);
  };

  // Admin: get sales analytics
  public query ({ caller }) func getSalesAnalytics() : async OrderLib.SalesAnalytics {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view sales analytics");
    };
    OrderLib.getSalesAnalytics(orders);
  };
};
