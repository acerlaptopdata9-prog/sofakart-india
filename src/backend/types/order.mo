import CommonTypes "common";

module {
  public type OrderStatus = {
    #processing;
    #confirmed;
    #shipped;
    #outForDelivery;
    #delivered;
    #cancelled;
  };

  public type PaymentMethod = {
    #upi;
    #card;
    #netBanking;
    #wallet;
    #emi;
    #cod;
  };

  public type OrderItem = {
    productId : CommonTypes.ProductId;
    productName : Text;
    priceInr : Nat;
    quantity : Nat;
  };

  public type Order = {
    id : CommonTypes.OrderId;
    userId : CommonTypes.UserId;
    items : [OrderItem];
    deliveryAddress : CommonTypes.Address;
    paymentMethod : PaymentMethod;
    subtotalInr : Nat;
    discountInr : Nat;
    deliveryChargeInr : Nat;
    totalInr : Nat;
    promoCode : ?Text;
    status : OrderStatus;
    statusHistory : [OrderStatusEntry];
    createdAt : CommonTypes.Timestamp;
    updatedAt : CommonTypes.Timestamp;
  };

  public type OrderStatusEntry = {
    status : OrderStatus;
    timestamp : CommonTypes.Timestamp;
    note : ?Text;
  };

  public type OrderInput = {
    items : [OrderItemInput];
    deliveryAddress : CommonTypes.Address;
    paymentMethod : PaymentMethod;
    promoCode : ?Text;
  };

  public type OrderItemInput = {
    productId : CommonTypes.ProductId;
    quantity : Nat;
  };
};
