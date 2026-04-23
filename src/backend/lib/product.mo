import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Float "mo:core/Float";
import Types "../types/product";
import CommonTypes "../types/common";

module {
  public func createProduct(
    products : Map.Map<CommonTypes.ProductId, Types.Product>,
    nextId : Nat,
    input : Types.ProductInput,
  ) : Types.Product {
    let now = Time.now();
    let product : Types.Product = {
      id = nextId;
      name = input.name;
      description = input.description;
      category = input.category;
      style = input.style;
      material = input.material;
      priceInr = input.priceInr;
      images = input.images;
      rating = 0.0;
      reviewCount = 0;
      stockCount = input.stockCount;
      dimensions = input.dimensions;
      weightKg = input.weightKg;
      careInstructions = input.careInstructions;
      warrantyYears = input.warrantyYears;
      createdAt = now;
      updatedAt = now;
    };
    products.add(nextId, product);
    product;
  };

  public func updateProduct(
    products : Map.Map<CommonTypes.ProductId, Types.Product>,
    id : CommonTypes.ProductId,
    input : Types.ProductInput,
  ) : ?Types.Product {
    switch (products.get(id)) {
      case null null;
      case (?existing) {
        let updated : Types.Product = {
          existing with
          name = input.name;
          description = input.description;
          category = input.category;
          style = input.style;
          material = input.material;
          priceInr = input.priceInr;
          images = input.images;
          stockCount = input.stockCount;
          dimensions = input.dimensions;
          weightKg = input.weightKg;
          careInstructions = input.careInstructions;
          warrantyYears = input.warrantyYears;
          updatedAt = Time.now();
        };
        products.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteProduct(
    products : Map.Map<CommonTypes.ProductId, Types.Product>,
    id : CommonTypes.ProductId,
  ) : Bool {
    switch (products.get(id)) {
      case null false;
      case (?_) {
        products.remove(id);
        true;
      };
    };
  };

  public func getProduct(
    products : Map.Map<CommonTypes.ProductId, Types.Product>,
    id : CommonTypes.ProductId,
  ) : ?Types.Product {
    products.get(id);
  };

  public func listProducts(
    products : Map.Map<CommonTypes.ProductId, Types.Product>,
    filter : ?Types.ProductFilter,
  ) : [Types.Product] {
    let all = products.entries();
    switch (filter) {
      case null {
        List.fromIter<Types.Product>(all.map(func((_, p)) = p)).toArray();
      };
      case (?f) {
        let filtered = all.filter(func((_, p) : (CommonTypes.ProductId, Types.Product)) : Bool {
          let categoryOk = switch (f.category) {
            case null true;
            case (?cat) p.category == cat;
          };
          let styleOk = switch (f.style) {
            case null true;
            case (?s) p.style == s;
          };
          let materialOk = switch (f.material) {
            case null true;
            case (?m) p.material == m;
          };
          let minPriceOk = switch (f.minPriceInr) {
            case null true;
            case (?minP) p.priceInr >= minP;
          };
          let maxPriceOk = switch (f.maxPriceInr) {
            case null true;
            case (?maxP) p.priceInr <= maxP;
          };
          let ratingOk = switch (f.minRating) {
            case null true;
            case (?minR) p.rating >= minR;
          };
          let searchOk = switch (f.searchText) {
            case null true;
            case (?q) {
              let lower = q.toLower();
              p.name.toLower().contains(#text lower) or p.description.toLower().contains(#text lower);
            };
          };
          categoryOk and styleOk and materialOk and minPriceOk and maxPriceOk and ratingOk and searchOk;
        });
        List.fromIter<Types.Product>(filtered.map(func((_, p)) = p)).toArray();
      };
    };
  };

  public func updateStock(
    products : Map.Map<CommonTypes.ProductId, Types.Product>,
    id : CommonTypes.ProductId,
    delta : Int,
  ) : Bool {
    switch (products.get(id)) {
      case null false;
      case (?existing) {
        let currentStock = existing.stockCount.toInt();
        let newStockInt = currentStock + delta;
        if (newStockInt < 0) {
          false;
        } else {
          let newStock = newStockInt.toNat();
          let updated : Types.Product = { existing with stockCount = newStock; updatedAt = Time.now() };
          products.add(id, updated);
          true;
        };
      };
    };
  };

  public func updateRating(
    products : Map.Map<CommonTypes.ProductId, Types.Product>,
    id : CommonTypes.ProductId,
    newRating : Float,
    reviewCount : Nat,
  ) : () {
    switch (products.get(id)) {
      case null ();
      case (?existing) {
        let updated : Types.Product = { existing with rating = newRating; reviewCount; updatedAt = Time.now() };
        products.add(id, updated);
      };
    };
  };

  // Seed sample sofa products for the Indian market
  public func seedSampleProducts(
    products : Map.Map<CommonTypes.ProductId, Types.Product>,
    nextIdRef : { var value : Nat },
  ) : () {
    if (not products.isEmpty()) return;

    let samples : [Types.ProductInput] = [
      {
        name = "Royal Comfort 3-Seater Fabric Sofa";
        description = "Luxurious 3-seater sofa with high-density foam cushions and premium fabric upholstery. Perfect for living rooms. Available in multiple colours.";
        category = #threeSeater;
        style = #contemporary;
        material = #fabric;
        priceInr = 32999;
        images = [];
        stockCount = 15;
        dimensions = { widthCm = 210; depthCm = 85; heightCm = 90 };
        weightKg = 48.0;
        careInstructions = "Vacuum regularly. Spot clean with mild detergent. Professional dry cleaning recommended for deep stains.";
        warrantyYears = 3;
      },
      {
        name = "Milano Italian Leather 2-Seater";
        description = "Premium Italian leather loveseat with solid wood legs and pocket spring cushions. Adds an elegant touch to any room.";
        category = #twoSeater;
        style = #modern;
        material = #leather;
        priceInr = 89999;
        images = [];
        stockCount = 8;
        dimensions = { widthCm = 160; depthCm = 88; heightCm = 85 };
        weightKg = 52.0;
        careInstructions = "Wipe with damp cloth. Use leather conditioner every 6 months. Avoid direct sunlight.";
        warrantyYears = 5;
      },
      {
        name = "Velvet Dreams L-Shaped Sectional";
        description = "Spacious L-shaped sectional sofa in premium velvet fabric. Ideal for large living rooms and family spaces. Modular design for flexible arrangement.";
        category = #lShaped;
        style = #modern;
        material = #fabric;
        priceInr = 74999;
        images = [];
        stockCount = 6;
        dimensions = { widthCm = 280; depthCm = 160; heightCm = 88 };
        weightKg = 95.0;
        careInstructions = "Brush with soft bristle brush. Vacuum weekly. Avoid prolonged exposure to sunlight to prevent fading.";
        warrantyYears = 3;
      },
      {
        name = "Maharaja Single Seater Accent Chair";
        description = "Handcrafted single-seater accent chair with teak wood frame and microfiber upholstery. Inspired by traditional Indian craftsmanship with a modern twist.";
        category = #oneSeater;
        style = #traditional;
        material = #microfiber;
        priceInr = 18999;
        images = [];
        stockCount = 20;
        dimensions = { widthCm = 85; depthCm = 80; heightCm = 95 };
        weightKg = 22.0;
        careInstructions = "Wipe with dry microfiber cloth. Avoid spills. Polish wood frame with teak oil annually.";
        warrantyYears = 2;
      },
      {
        name = "Urban Loft Sectional Sofa";
        description = "Contemporary sectional sofa perfect for modern apartments. Features removable and washable covers, and high-resilience foam for lasting comfort.";
        category = #sectional;
        style = #contemporary;
        material = #microfiber;
        priceInr = 54999;
        images = [];
        stockCount = 10;
        dimensions = { widthCm = 260; depthCm = 155; heightCm = 82 };
        weightKg = 85.0;
        careInstructions = "Machine wash covers at 30°C. Fluff cushions regularly. Rotate cushions monthly for even wear.";
        warrantyYears = 3;
      },
      {
        name = "Heritage Walnut 3-Seater Leather Sofa";
        description = "Timeless mid-century modern sofa with genuine leather upholstery and solid walnut legs. A statement piece for discerning homeowners.";
        category = #threeSeater;
        style = #midCentury;
        material = #leather;
        priceInr = 179999;
        images = [];
        stockCount = 4;
        dimensions = { widthCm = 220; depthCm = 82; heightCm = 78 };
        weightKg = 60.0;
        careInstructions = "Clean with pH-neutral leather cleaner. Apply leather conditioner quarterly. Keep away from heat sources.";
        warrantyYears = 7;
      },
      {
        name = "Cozy Corner 2-Seater Microfiber Loveseat";
        description = "Compact and cozy loveseat ideal for studio apartments and small living rooms. Super-soft microfiber fabric with memory foam cushions.";
        category = #twoSeater;
        style = #contemporary;
        material = #microfiber;
        priceInr = 22999;
        images = [];
        stockCount = 18;
        dimensions = { widthCm = 155; depthCm = 80; heightCm = 85 };
        weightKg = 32.0;
        careInstructions = "Blot spills immediately. Clean with upholstery cleaner. Steam clean for deep cleaning.";
        warrantyYears = 2;
      },
      {
        name = "Grand Palace L-Shaped Leather Sofa";
        description = "Majestic L-shaped leather sofa with recliner mechanism. Premium bonded leather with tufted back cushions. The epitome of luxury living for Indian homes.";
        category = #lShaped;
        style = #traditional;
        material = #leather;
        priceInr = 199999;
        images = [];
        stockCount = 3;
        dimensions = { widthCm = 300; depthCm = 180; heightCm = 95 };
        weightKg = 115.0;
        careInstructions = "Wipe down weekly with slightly damp cloth. Use genuine leather conditioner every 3 months. Avoid sharp objects.";
        warrantyYears = 5;
      },
    ];

    for (input in samples.vals()) {
      let id = nextIdRef.value;
      nextIdRef.value += 1;
      let now = Time.now();
      let product : Types.Product = {
        id;
        name = input.name;
        description = input.description;
        category = input.category;
        style = input.style;
        material = input.material;
        priceInr = input.priceInr;
        images = input.images;
        rating = 0.0;
        reviewCount = 0;
        stockCount = input.stockCount;
        dimensions = input.dimensions;
        weightKg = input.weightKg;
        careInstructions = input.careInstructions;
        warrantyYears = input.warrantyYears;
        createdAt = now;
        updatedAt = now;
      };
      products.add(id, product);
    };
  };
};
