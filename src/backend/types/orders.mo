import Common "common";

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
    #creditCard;
    #debitCard;
    #netBanking;
    #wallet;
    #emi;
    #cashOnDelivery;
  };

  public type IndianState = {
    #andhraPradesh;
    #arunachalPradesh;
    #assam;
    #bihar;
    #chhattisgarh;
    #goa;
    #gujarat;
    #haryana;
    #himachalPradesh;
    #jharkhand;
    #karnataka;
    #kerala;
    #madhyaPradesh;
    #maharashtra;
    #manipur;
    #meghalaya;
    #mizoram;
    #nagaland;
    #odisha;
    #punjab;
    #rajasthan;
    #sikkim;
    #tamilNadu;
    #telangana;
    #tripura;
    #uttarPradesh;
    #uttarakhand;
    #westBengal;
    #delhi;
    #jammuAndKashmir;
    #ladakh;
    #chandigarh;
    #puducherry;
    #other;
  };

  public type DeliveryAddress = {
    recipientName : Text;
    phone : Text;
    addressLine1 : Text;
    addressLine2 : Text;
    city : Text;
    state : IndianState;
    pincode : Text;
  };

  public type OrderItem = {
    productId : Common.ProductId;
    productName : Text;
    quantity : Nat;
    unitPriceInr : Nat;
  };

  public type Order = {
    id : Common.OrderId;
    userId : Common.UserId;
    items : [OrderItem];
    deliveryAddress : DeliveryAddress;
    paymentMethod : PaymentMethod;
    promoCode : ?Text;
    discountInr : Nat;
    subtotalInr : Nat;
    deliveryChargeInr : Nat;
    totalInr : Nat;
    status : OrderStatus;
    statusHistory : [OrderStatusEvent];
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type OrderStatusEvent = {
    status : OrderStatus;
    note : Text;
    timestamp : Common.Timestamp;
  };

  public type CreateOrderRequest = {
    items : [{ productId : Common.ProductId; quantity : Nat }];
    deliveryAddress : DeliveryAddress;
    paymentMethod : PaymentMethod;
    promoCode : ?Text;
  };
};
