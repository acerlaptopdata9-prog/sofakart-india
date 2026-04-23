import Common "common";

module {
  public type DiscountType = {
    #percentage : Nat;  // 0-100
    #fixedInr : Nat;
  };

  public type PromoCode = {
    code : Text;
    discountType : DiscountType;
    minOrderInr : Nat;
    maxUsageCount : Nat;
    usedCount : Nat;
    expiresAt : Common.Timestamp;
    isActive : Bool;
    createdAt : Common.Timestamp;
  };

  public type PromoValidationResult = {
    isValid : Bool;
    discountInr : Nat;
    message : Text;
  };
};
