import CommonTypes "common";

module {
  public type UserProfile = {
    name : Text;
    email : ?Text;
    phone : ?Text;
    savedAddresses : [CommonTypes.Address];
    wishlist : [CommonTypes.ProductId];
    createdAt : CommonTypes.Timestamp;
    updatedAt : CommonTypes.Timestamp;
  };
};
