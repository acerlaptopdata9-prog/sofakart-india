import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type ProductCategory = {
    #oneSeat;
    #twoSeat;
    #threeSeat;
    #sectional;
    #lShaped;
  };

  public type ProductStyle = {
    #modern;
    #midCentury;
    #contemporary;
    #traditional;
  };

  public type ProductMaterial = {
    #leather;
    #fabric;
    #microfiber;
  };

  public type Dimensions = {
    widthCm : Nat;
    depthCm : Nat;
    heightCm : Nat;
  };

  public type Product = {
    id : Common.ProductId;
    name : Text;
    description : Text;
    category : ProductCategory;
    style : ProductStyle;
    material : ProductMaterial;
    priceInr : Nat;
    images : [Storage.ExternalBlob];
    rating : Float;
    ratingCount : Nat;
    stockCount : Nat;
    dimensions : Dimensions;
    weightKg : Float;
    careInstructions : Text;
    warrantyMonths : Nat;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type CreateProductRequest = {
    name : Text;
    description : Text;
    category : ProductCategory;
    style : ProductStyle;
    material : ProductMaterial;
    priceInr : Nat;
    images : [Storage.ExternalBlob];
    stockCount : Nat;
    dimensions : Dimensions;
    weightKg : Float;
    careInstructions : Text;
    warrantyMonths : Nat;
  };

  public type UpdateProductRequest = {
    id : Common.ProductId;
    name : ?Text;
    description : ?Text;
    category : ?ProductCategory;
    style : ?ProductStyle;
    material : ?ProductMaterial;
    priceInr : ?Nat;
    images : ?[Storage.ExternalBlob];
    stockCount : ?Nat;
    dimensions : ?Dimensions;
    weightKg : ?Float;
    careInstructions : ?Text;
    warrantyMonths : ?Nat;
  };

  public type ProductFilter = {
    category : ?ProductCategory;
    style : ?ProductStyle;
    material : ?ProductMaterial;
    minPriceInr : ?Nat;
    maxPriceInr : ?Nat;
    minRating : ?Float;
    searchText : ?Text;
  };
};
