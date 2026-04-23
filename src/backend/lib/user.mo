import Debug "mo:core/Debug";
import Map "mo:core/Map";
import CommonTypes "../types/common";
import UserTypes "../types/user";

module {
  public func getProfile(
    profiles : Map.Map<Principal, UserTypes.UserProfile>,
    userId : Principal,
  ) : ?UserTypes.UserProfile {
    Debug.todo();
  };

  public func saveProfile(
    profiles : Map.Map<Principal, UserTypes.UserProfile>,
    userId : Principal,
    input : UserTypes.SaveProfileInput,
  ) : UserTypes.UserProfile {
    Debug.todo();
  };

  public func addAddress(
    profiles : Map.Map<Principal, UserTypes.UserProfile>,
    userId : Principal,
    address : CommonTypes.Address,
  ) : [CommonTypes.Address] {
    Debug.todo();
  };

  public func removeAddress(
    profiles : Map.Map<Principal, UserTypes.UserProfile>,
    userId : Principal,
    index : Nat,
  ) : [CommonTypes.Address] {
    Debug.todo();
  };

  public func addToWishlist(
    profiles : Map.Map<Principal, UserTypes.UserProfile>,
    userId : Principal,
    productId : CommonTypes.ProductId,
  ) : [CommonTypes.ProductId] {
    Debug.todo();
  };

  public func removeFromWishlist(
    profiles : Map.Map<Principal, UserTypes.UserProfile>,
    userId : Principal,
    productId : CommonTypes.ProductId,
  ) : [CommonTypes.ProductId] {
    Debug.todo();
  };
};
