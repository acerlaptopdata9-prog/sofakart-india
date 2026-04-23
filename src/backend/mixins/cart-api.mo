import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import CartTypes "../types/cart";
import CommonTypes "../types/common";
import CartLib "../lib/cart";

mixin (
  accessControlState : AccessControl.AccessControlState,
  carts : Map.Map<CommonTypes.CartId, CartTypes.Cart>,
  promoCodes : Map.Map<Text, CartTypes.PromoCode>,
) {
  // Cart operations — works for both guests (by session id) and logged-in users (by principal)
  public query func getCart(cartId : CommonTypes.CartId) : async CartTypes.Cart {
    CartLib.getCart(carts, cartId);
  };

  public shared func addToCart(cartId : CommonTypes.CartId, productId : CommonTypes.ProductId, quantity : Nat) : async CartTypes.Cart {
    CartLib.addToCart(carts, cartId, productId, quantity);
  };

  public shared func removeFromCart(cartId : CommonTypes.CartId, productId : CommonTypes.ProductId) : async CartTypes.Cart {
    CartLib.removeFromCart(carts, cartId, productId);
  };

  public shared func updateCartItem(cartId : CommonTypes.CartId, productId : CommonTypes.ProductId, quantity : Nat) : async CartTypes.Cart {
    CartLib.updateCartItem(carts, cartId, productId, quantity);
  };

  public shared func clearCart(cartId : CommonTypes.CartId) : async () {
    CartLib.clearCart(carts, cartId);
  };

  // Promo code validation — public
  public query func validatePromoCode(code : Text, cartSubtotalInr : Nat) : async CartTypes.PromoValidation {
    CartLib.validatePromoCode(promoCodes, code, cartSubtotalInr);
  };

};
