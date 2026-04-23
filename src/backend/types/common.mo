module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type ProductId = Nat;
  public type OrderId = Nat;
  public type CartId = Text; // session id for guests, principal text for logged-in users

  public type IndianState = Text; // e.g. "Maharashtra", "Karnataka", "Delhi", etc.

  public type Address = {
    fullName : Text;
    phone : Text;
    line1 : Text;
    line2 : ?Text;
    city : Text;
    state : IndianState;
    pincode : Text;
    isDefault : Bool;
  };
};
