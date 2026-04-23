import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ProductTypes "../types/product";
import CommonTypes "../types/common";
import ProductLib "../lib/product";

mixin (
  accessControlState : AccessControl.AccessControlState,
  products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
  nextProductId : { var value : Nat },
) {
  // Public queries — no auth required
  public query func listProducts(filter : ?ProductTypes.ProductFilter) : async [ProductTypes.Product] {
    ProductLib.listProducts(products, filter);
  };

  public query func getProduct(id : CommonTypes.ProductId) : async ?ProductTypes.Product {
    ProductLib.getProduct(products, id);
  };

  // Admin-only mutations
  public shared ({ caller }) func createProduct(input : ProductTypes.ProductInput) : async ProductTypes.Product {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create products");
    };
    let id = nextProductId.value;
    nextProductId.value += 1;
    ProductLib.createProduct(products, id, input);
  };

  public shared ({ caller }) func updateProduct(id : CommonTypes.ProductId, input : ProductTypes.ProductInput) : async ?ProductTypes.Product {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    ProductLib.updateProduct(products, id, input);
  };

  public shared ({ caller }) func deleteProduct(id : CommonTypes.ProductId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    ProductLib.deleteProduct(products, id);
  };

  public shared ({ caller }) func updateProductStock(id : CommonTypes.ProductId, newStock : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update stock");
    };
    // Set stock to exact value by computing delta
    switch (ProductLib.getProduct(products, id)) {
      case null false;
      case (?product) {
        let delta : Int = newStock.toInt() - product.stockCount.toInt();
        ProductLib.updateStock(products, id, delta);
      };
    };
  };
};
