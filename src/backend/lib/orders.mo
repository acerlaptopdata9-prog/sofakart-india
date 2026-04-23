import Debug "mo:core/Debug";
import Map "mo:core/Map";
import List "mo:core/List";
import OrderTypes "../types/orders";
import CatalogTypes "../types/catalog";
import PromoTypes "../types/promos";
import Common "../types/common";

module {
  public func createOrder(
    orders : Map.Map<Common.OrderId, OrderTypes.Order>,
    products : Map.Map<Common.ProductId, CatalogTypes.Product>,
    promoCodes : Map.Map<Text, PromoTypes.PromoCode>,
    nextId : Nat,
    userId : Common.UserId,
    req : OrderTypes.CreateOrderRequest,
  ) : OrderTypes.Order {
    Debug.todo();
  };

  public func getOrder(
    orders : Map.Map<Common.OrderId, OrderTypes.Order>,
    id : Common.OrderId,
  ) : ?OrderTypes.Order {
    Debug.todo();
  };

  public func listUserOrders(
    orders : Map.Map<Common.OrderId, OrderTypes.Order>,
    userId : Common.UserId,
  ) : [OrderTypes.Order] {
    Debug.todo();
  };

  public func listAllOrders(
    orders : Map.Map<Common.OrderId, OrderTypes.Order>,
  ) : [OrderTypes.Order] {
    Debug.todo();
  };

  public func updateOrderStatus(
    orders : Map.Map<Common.OrderId, OrderTypes.Order>,
    id : Common.OrderId,
    newStatus : OrderTypes.OrderStatus,
    note : Text,
  ) : ?OrderTypes.Order {
    Debug.todo();
  };

  public func getSalesAnalytics(
    orders : Map.Map<Common.OrderId, OrderTypes.Order>,
  ) : {
    totalOrders : Nat;
    totalRevenueInr : Nat;
    ordersByStatus : [(OrderTypes.OrderStatus, Nat)];
  } {
    Debug.todo();
  };
};
