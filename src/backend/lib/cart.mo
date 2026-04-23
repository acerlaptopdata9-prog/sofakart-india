import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";
import CartTypes "../types/cart";
import CommonTypes "../types/common";

module {
  func emptyCart() : CartTypes.Cart {
    { items = []; updatedAt = Time.now() };
  };

  public func getCart(
    carts : Map.Map<CommonTypes.CartId, CartTypes.Cart>,
    cartId : CommonTypes.CartId,
  ) : CartTypes.Cart {
    switch (carts.get(cartId)) {
      case null emptyCart();
      case (?cart) cart;
    };
  };

  public func addToCart(
    carts : Map.Map<CommonTypes.CartId, CartTypes.Cart>,
    cartId : CommonTypes.CartId,
    productId : CommonTypes.ProductId,
    quantity : Nat,
  ) : CartTypes.Cart {
    let cart = getCart(carts, cartId);
    let existingItems = List.fromArray<CartTypes.CartItem>(cart.items);
    let found = existingItems.findIndex(func(item) { item.productId == productId });
    switch (found) {
      case (?_idx) {
        existingItems.mapInPlace(func(item) {
          if (item.productId == productId) { { item with quantity = item.quantity + quantity } } else item
        });
      };
      case null {
        existingItems.add({ productId; quantity });
      };
    };
    let updated : CartTypes.Cart = { items = existingItems.toArray(); updatedAt = Time.now() };
    carts.add(cartId, updated);
    updated;
  };

  public func removeFromCart(
    carts : Map.Map<CommonTypes.CartId, CartTypes.Cart>,
    cartId : CommonTypes.CartId,
    productId : CommonTypes.ProductId,
  ) : CartTypes.Cart {
    let cart = getCart(carts, cartId);
    let newItems = cart.items.filter(func(item : CartTypes.CartItem) : Bool { item.productId != productId });
    let updated : CartTypes.Cart = { items = newItems; updatedAt = Time.now() };
    carts.add(cartId, updated);
    updated;
  };

  public func updateCartItem(
    carts : Map.Map<CommonTypes.CartId, CartTypes.Cart>,
    cartId : CommonTypes.CartId,
    productId : CommonTypes.ProductId,
    quantity : Nat,
  ) : CartTypes.Cart {
    let cart = getCart(carts, cartId);
    let updated : CartTypes.Cart = if (quantity == 0) {
      { items = cart.items.filter(func(item : CartTypes.CartItem) : Bool { item.productId != productId }); updatedAt = Time.now() };
    } else {
      let items = List.fromArray<CartTypes.CartItem>(cart.items);
      let found = items.findIndex(func(item) { item.productId == productId });
      switch (found) {
        case (?_) {
          items.mapInPlace(func(item) {
            if (item.productId == productId) { { item with quantity } } else item
          });
        };
        case null {
          items.add({ productId; quantity });
        };
      };
      { items = items.toArray(); updatedAt = Time.now() };
    };
    carts.add(cartId, updated);
    updated;
  };

  public func clearCart(
    carts : Map.Map<CommonTypes.CartId, CartTypes.Cart>,
    cartId : CommonTypes.CartId,
  ) : () {
    carts.add(cartId, emptyCart());
  };

  public func validatePromoCode(
    promoCodes : Map.Map<Text, CartTypes.PromoCode>,
    code : Text,
    cartSubtotalInr : Nat,
  ) : CartTypes.PromoValidation {
    switch (promoCodes.get(code.toUpper())) {
      case null { #invalid "Promo code not found" };
      case (?promo) {
        if (not promo.isActive) return #invalid "Promo code is no longer active";
        switch (promo.expiresAt) {
          case (?expiry) {
            if (Time.now() > expiry) return #invalid "Promo code has expired";
          };
          case null {};
        };
        if (cartSubtotalInr < promo.minOrderInr) {
          return #invalid ("Minimum order of ₹" # promo.minOrderInr.toText() # " required for this promo code");
        };
        let rawDiscount = cartSubtotalInr * promo.discountPercent / 100;
        let discountInr = switch (promo.maxDiscountInr) {
          case null rawDiscount;
          case (?cap) if (rawDiscount > cap) cap else rawDiscount;
        };
        #valid { discountInr; discountPercent = promo.discountPercent };
      };
    };
  };

  public func createPromoCode(
    promoCodes : Map.Map<Text, CartTypes.PromoCode>,
    code : Text,
    discountPercent : Nat,
    maxDiscountInr : ?Nat,
    minOrderInr : Nat,
    expiresAt : ?CommonTypes.Timestamp,
  ) : CartTypes.PromoCode {
    let promo : CartTypes.PromoCode = {
      code = code.toUpper();
      discountPercent;
      maxDiscountInr;
      minOrderInr;
      expiresAt;
      isActive = true;
    };
    promoCodes.add(code.toUpper(), promo);
    promo;
  };

  public func deactivatePromoCode(
    promoCodes : Map.Map<Text, CartTypes.PromoCode>,
    code : Text,
  ) : Bool {
    switch (promoCodes.get(code.toUpper())) {
      case null false;
      case (?promo) {
        promoCodes.add(code.toUpper(), { promo with isActive = false });
        true;
      };
    };
  };

  public func listPromoCodes(
    promoCodes : Map.Map<Text, CartTypes.PromoCode>,
  ) : [CartTypes.PromoCode] {
    List.fromIter<CartTypes.PromoCode>(promoCodes.values()).toArray();
  };
};
