import CommonTypes "common";

module {
  public type SalesStats = {
    totalOrders : Nat;
    totalRevenueInr : Nat;
    ordersThisMonth : Nat;
    revenueThisMonthInr : Nat;
    avgOrderValueInr : Nat;
    topProducts : [ProductStat];
  };

  public type ProductStat = {
    productId : CommonTypes.ProductId;
    productName : Text;
    unitsSold : Nat;
    revenueInr : Nat;
  };

  public type InventoryAlert = {
    productId : CommonTypes.ProductId;
    productName : Text;
    stockCount : Nat;
  };

  public type MonthlyRevenue = {
    year : Int;
    month : Int; // 1-12
    revenueInr : Nat;
    orderCount : Nat;
  };

  public type OrderStatusBreakdown = {
    processing : Nat;
    confirmed : Nat;
    shipped : Nat;
    outForDelivery : Nat;
    delivered : Nat;
    cancelled : Nat;
  };

  public type CustomerSummary = {
    userId : CommonTypes.UserId;
    orderCount : Nat;
    totalSpentInr : Nat;
    lastOrderAt : CommonTypes.Timestamp;
  };

  public type PromoCodeInput = {
    code : Text;
    discountPercent : Nat;
    maxDiscountInr : ?Nat;
    minOrderInr : Nat;
    expiresAt : ?CommonTypes.Timestamp;
  };
};
