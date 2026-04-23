import Storage "mo:caffeineai-object-storage/Storage";
import Common "../types/common";

module {
  public type Timestamp = Common.Timestamp;
  public type Category = {
    #oneSeater;
    #twoSeater;
    #threeSeater;
    #sectional;
    #lShaped;
  };

  public type Style = {
    #modern;
    #midCentury;
    #contemporary;
    #traditional;
  };

  public type Material = {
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
    id : ProductId;
    name : Text;
    description : Text;
    category : Category;
    style : Style;
    material : Material;
    priceInr : Nat;
    images : [Storage.ExternalBlob];
    rating : Float;
    reviewCount : Nat;
    stockCount : Nat;
    dimensions : Dimensions;
    weightKg : Float;
    careInstructions : Text;
    warrantyYears : Nat;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type ProductId = Nat;

  public type ProductInput = {
    name : Text;
    description : Text;
    category : Category;
    style : Style;
    material : Material;
    priceInr : Nat;
    images : [Storage.ExternalBlob];
    stockCount : Nat;
    dimensions : Dimensions;
    weightKg : Float;
    careInstructions : Text;
    warrantyYears : Nat;
  };

  public type ProductFilter = {
    category : ?Category;
    style : ?Style;
    material : ?Material;
    minPriceInr : ?Nat;
    maxPriceInr : ?Nat;
    minRating : ?Float;
    searchText : ?Text;
  };
};
