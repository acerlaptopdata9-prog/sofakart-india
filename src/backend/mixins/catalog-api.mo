import Debug "mo:core/Debug";
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import CatalogTypes "../types/catalog";

mixin (
  accessControlState : AccessControl.AccessControlState,
  products : Map.Map<CommonTypes.ProductId, CatalogTypes.Product>,
  nextProductId : { var value : Nat },
) {
  // Public: browse products
  public query func listProducts(filterOpt : ?CatalogTypes.ProductFilter) : async [CatalogTypes.Product] {
    Debug.todo();
  };

  public query func getProduct(id : CommonTypes.ProductId) : async ?CatalogTypes.Product {
    Debug.todo();
  };

  // Admin: product CRUD
  public shared ({ caller }) func createProduct(input : CatalogTypes.CreateProductInput) : async CatalogTypes.Product {
    Debug.todo();
  };

  public shared ({ caller }) func updateProduct(id : CommonTypes.ProductId, input : CatalogTypes.UpdateProductInput) : async ?CatalogTypes.Product {
    Debug.todo();
  };

  public shared ({ caller }) func deleteProduct(id : CommonTypes.ProductId) : async Bool {
    Debug.todo();
  };

  public shared ({ caller }) func updateStock(id : CommonTypes.ProductId, newStock : Nat) : async Bool {
    Debug.todo();
  };
};
