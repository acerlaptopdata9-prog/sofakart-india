import Debug "mo:core/Debug";
import Map "mo:core/Map";
import List "mo:core/List";
import Types "../types/catalog";
import Common "../types/common";

module {
  public func listProducts(
    products : Map.Map<Common.ProductId, Types.Product>,
    filter : ?Types.ProductFilter,
  ) : [Types.Product] {
    Debug.todo();
  };

  public func getProduct(
    products : Map.Map<Common.ProductId, Types.Product>,
    id : Common.ProductId,
  ) : ?Types.Product {
    Debug.todo();
  };

  public func createProduct(
    products : Map.Map<Common.ProductId, Types.Product>,
    nextId : Nat,
    req : Types.CreateProductRequest,
  ) : Types.Product {
    Debug.todo();
  };

  public func updateProduct(
    products : Map.Map<Common.ProductId, Types.Product>,
    req : Types.UpdateProductRequest,
  ) : ?Types.Product {
    Debug.todo();
  };

  public func deleteProduct(
    products : Map.Map<Common.ProductId, Types.Product>,
    id : Common.ProductId,
  ) : Bool {
    Debug.todo();
  };

  public func adjustStock(
    products : Map.Map<Common.ProductId, Types.Product>,
    id : Common.ProductId,
    delta : Int,
  ) : Bool {
    Debug.todo();
  };
};
