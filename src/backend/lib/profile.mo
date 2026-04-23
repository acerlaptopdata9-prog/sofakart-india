import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import ProfileTypes "../types/profile";
import CommonTypes "../types/common";

module {
  func defaultProfile(userId : CommonTypes.UserId, name : Text, email : ?Text, phone : ?Text) : ProfileTypes.UserProfile {
    let now = Time.now();
    {
      name;
      email;
      phone;
      savedAddresses = [];
      wishlist = [];
      createdAt = now;
      updatedAt = now;
    };
  };

  public func getProfile(
    profiles : Map.Map<CommonTypes.UserId, ProfileTypes.UserProfile>,
    userId : CommonTypes.UserId,
  ) : ?ProfileTypes.UserProfile {
    profiles.get(userId);
  };

  public func saveProfile(
    profiles : Map.Map<CommonTypes.UserId, ProfileTypes.UserProfile>,
    userId : CommonTypes.UserId,
    name : Text,
    email : ?Text,
    phone : ?Text,
  ) : ProfileTypes.UserProfile {
    let existing = profiles.get(userId);
    let updated = switch (existing) {
      case null defaultProfile(userId, name, email, phone);
      case (?p) { { p with name = name; email = email; phone = phone; updatedAt = Time.now() } };
    };
    profiles.add(userId, updated);
    updated;
  };

  public func addAddress(
    profiles : Map.Map<CommonTypes.UserId, ProfileTypes.UserProfile>,
    userId : CommonTypes.UserId,
    address : CommonTypes.Address,
  ) : ProfileTypes.UserProfile {
    let profile = switch (profiles.get(userId)) {
      case null defaultProfile(userId, "", null, null);
      case (?p) p;
    };
    let updated : ProfileTypes.UserProfile = {
      profile with
      savedAddresses = profile.savedAddresses.concat([address]);
      updatedAt = Time.now();
    };
    profiles.add(userId, updated);
    updated;
  };

  public func removeAddress(
    profiles : Map.Map<CommonTypes.UserId, ProfileTypes.UserProfile>,
    userId : CommonTypes.UserId,
    addressIndex : Nat,
  ) : ProfileTypes.UserProfile {
    let profile = switch (profiles.get(userId)) {
      case null defaultProfile(userId, "", null, null);
      case (?p) p;
    };
    let newAddresses = List.empty<CommonTypes.Address>();
    var idx : Nat = 0;
    for (addr in profile.savedAddresses.vals()) {
      if (idx != addressIndex) newAddresses.add(addr);
      idx += 1;
    };
    let updated : ProfileTypes.UserProfile = {
      profile with
      savedAddresses = newAddresses.toArray();
      updatedAt = Time.now();
    };
    profiles.add(userId, updated);
    updated;
  };

  public func addToWishlist(
    profiles : Map.Map<CommonTypes.UserId, ProfileTypes.UserProfile>,
    userId : CommonTypes.UserId,
    productId : CommonTypes.ProductId,
  ) : ProfileTypes.UserProfile {
    let profile = switch (profiles.get(userId)) {
      case null defaultProfile(userId, "", null, null);
      case (?p) p;
    };
    // Avoid duplicates
    let exists = profile.wishlist.find(func(id : CommonTypes.ProductId) : Bool { id == productId });
    let newWishlist = switch (exists) {
      case (?_) profile.wishlist;
      case null profile.wishlist.concat([productId]);
    };
    let updated : ProfileTypes.UserProfile = {
      profile with
      wishlist = newWishlist;
      updatedAt = Time.now();
    };
    profiles.add(userId, updated);
    updated;
  };

  public func removeFromWishlist(
    profiles : Map.Map<CommonTypes.UserId, ProfileTypes.UserProfile>,
    userId : CommonTypes.UserId,
    productId : CommonTypes.ProductId,
  ) : ProfileTypes.UserProfile {
    let profile = switch (profiles.get(userId)) {
      case null defaultProfile(userId, "", null, null);
      case (?p) p;
    };
    let updated : ProfileTypes.UserProfile = {
      profile with
      wishlist = profile.wishlist.filter(func(id : CommonTypes.ProductId) : Bool { id != productId });
      updatedAt = Time.now();
    };
    profiles.add(userId, updated);
    updated;
  };
};
