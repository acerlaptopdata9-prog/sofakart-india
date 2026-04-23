import Orders "orders";
import Common "common";

module {
  public type UserProfile = {
    name : Text;
    phone : Text;
    email : Text;
    savedAddresses : [Orders.DeliveryAddress];
    wishlist : [Common.ProductId];
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type SaveProfileRequest = {
    name : Text;
    phone : Text;
    email : Text;
  };
};
