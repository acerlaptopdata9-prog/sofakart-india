import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import CommonTypes "types/common";
import ProductTypes "types/product";
import OrderTypes "types/order";
import CartTypes "types/cart";
import ProfileTypes "types/profile";
import ProductMixin "mixins/product-api";
import OrderMixin "mixins/order-api";
import CartMixin "mixins/cart-api";
import ProfileMixin "mixins/profile-api";
import AdminAnalyticsMixin "mixins/admin-analytics-api";
import ProductLib "lib/product";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object storage for product images
  include MixinObjectStorage();

  // Products
  let products = Map.empty<CommonTypes.ProductId, ProductTypes.Product>();
  var nextProductIdValue : Nat = 1;
  let nextProductId = { var value = nextProductIdValue };
  include ProductMixin(accessControlState, products, nextProductId);

  // Seed sample sofa products on first run
  ProductLib.seedSampleProducts(products, nextProductId);

  // Orders
  let orders = Map.empty<CommonTypes.OrderId, OrderTypes.Order>();
  var nextOrderIdValue : Nat = 1;
  let nextOrderId = { var value = nextOrderIdValue };

  // Promo codes (shared between cart and orders)
  let promoCodes = Map.empty<Text, CartTypes.PromoCode>();

  include OrderMixin(accessControlState, orders, nextOrderId, products, promoCodes);

  // Carts (guest + logged-in)
  let carts = Map.empty<CommonTypes.CartId, CartTypes.Cart>();
  include CartMixin(accessControlState, carts, promoCodes);

  // User profiles
  let profiles = Map.empty<CommonTypes.UserId, ProfileTypes.UserProfile>();
  include ProfileMixin(accessControlState, profiles);

  // Admin analytics, inventory management, customer management, promo code management
  include AdminAnalyticsMixin(accessControlState, orders, products, promoCodes);
};
