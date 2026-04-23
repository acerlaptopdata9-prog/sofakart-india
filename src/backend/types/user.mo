import CommonTypes "common";

module {
  public type UserProfile = {
    name : Text;
    email : Text;
    phone : Text;
    addresses : [CommonTypes.Address];
    wishlist : [CommonTypes.ProductId];
    createdAt : CommonTypes.Timestamp;
  };

  public type SaveProfileInput = {
    name : Text;
    email : Text;
    phone : Text;
  };
};
