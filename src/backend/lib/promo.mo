import Debug "mo:core/Debug";
import Map "mo:core/Map";
import CommonTypes "../types/common";
import PromoTypes "../types/promo";
import CartTypes "../types/cart";

module {
  public func createPromoCode(
    promoCodes : Map.Map<Text, PromoTypes.PromoCode>,
    input : PromoTypes.PromoCode,
  ) : () {
    Debug.todo();
  };

  public func validateAndApplyPromo(
    promoCodes : Map.Map<Text, PromoTypes.PromoCode>,
    code : Text,
    cartTotal : Nat,
  ) : ?PromoTypes.ApplyPromoResult {
    Debug.todo();
  };

  public func deactivatePromoCode(
    promoCodes : Map.Map<Text, PromoTypes.PromoCode>,
    code : Text,
  ) : Bool {
    Debug.todo();
  };

  public func listPromoCodes(
    promoCodes : Map.Map<Text, PromoTypes.PromoCode>,
  ) : [PromoTypes.PromoCode] {
    Debug.todo();
  };
};
