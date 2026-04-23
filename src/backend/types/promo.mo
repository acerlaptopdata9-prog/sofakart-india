import CommonTypes "common";

module {
  public type DiscountType = {
    #percentage : Nat; // 0-100
    #flatInr : Nat;
  };

  public type PromoCode = {
    code : Text;
    discountType : DiscountType;
    minOrderInr : Nat;
    maxUsageCount : Nat;
    usedCount : Nat;
    expiresAt : CommonTypes.Timestamp;
    isActive : Bool;
  };

  public type ApplyPromoResult = {
    discountInr : Nat;
    finalPriceInr : Nat;
  };
};
