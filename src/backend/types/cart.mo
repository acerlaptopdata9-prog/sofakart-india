import CommonTypes "common";

module {
  public type CartItem = {
    productId : CommonTypes.ProductId;
    quantity : Nat;
  };

  public type Cart = {
    items : [CartItem];
    updatedAt : CommonTypes.Timestamp;
  };

  public type PromoCode = {
    code : Text;
    discountPercent : Nat;
    maxDiscountInr : ?Nat;
    minOrderInr : Nat;
    expiresAt : ?CommonTypes.Timestamp;
    isActive : Bool;
  };

  public type PromoValidation = {
    #valid : { discountInr : Nat; discountPercent : Nat };
    #invalid : Text;
  };
};
