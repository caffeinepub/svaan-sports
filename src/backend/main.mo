import Int "mo:core/Int";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Map "mo:core/Map";
import Blob "mo:core/Blob";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Float "mo:core/Float";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  include MixinStorage();

  // Data Models
  type Product = {
    id : Nat;
    name : Text;
    category : Text;
    description : Text;
    origin : Text;
    destination : Text;
    price : Float;
    isActive : Bool;
    createdAt : Int;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.id, product2.id);
    };
  };

  type Inquiry = {
    id : Nat;
    name : Text;
    company : Text;
    email : Text;
    message : Text;
    productInterest : Text;
    timestamp : Int;
  };

  module Inquiry {
    public func compare(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      Nat.compare(inquiry1.id, inquiry2.id);
    };
  };

  type ImageMeta = {
    id : Nat;
    productId : Nat;
    blobId : Blob;
    fileName : Text;
    uploadedAt : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  // Persistent state
  var nextProductId = 0;
  var nextInquiryId = 0;
  var nextImageId = 0;

  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let products = Map.empty<Nat, Product>();
  let inquiries = Map.empty<Nat, Inquiry>();
  let images = Map.empty<Nat, ImageMeta>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile API
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Public API
  public query ({ caller }) func getAllActiveProducts() : async [Product] {
    let activeProductsArr = products.toArray().filter(
      func(tuple) {
        tuple.1.isActive;
      }
    ).map(func(tuple) { tuple.1 });

    activeProductsArr.sort();
  };

  public query ({ caller }) func getProductById(id : Nat) : async ?Product {
    products.get(id);
  };

  public shared ({ caller }) func submitInquiry(
    name : Text,
    company : Text,
    email : Text,
    message : Text,
    productInterest : Text,
  ) : async () {
    let inquiry : Inquiry = {
      id = nextInquiryId;
      name;
      company;
      email;
      message;
      productInterest;
      timestamp = Time.now();
    };
    inquiries.add(nextInquiryId, inquiry);
    nextInquiryId += 1;
  };

  // Admin-only API
  public shared ({ caller }) func addProduct(
    name : Text,
    category : Text,
    description : Text,
    origin : Text,
    destination : Text,
    price : Float,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    let product : Product = {
      id = nextProductId;
      name;
      category;
      description;
      origin;
      destination;
      price;
      isActive = true;
      createdAt = Time.now();
    };
    products.add(nextProductId, product);
    nextProductId += 1;
  };

  public shared ({ caller }) func updateProduct(
    id : Nat,
    name : Text,
    category : Text,
    description : Text,
    origin : Text,
    destination : Text,
    price : Float,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?existingProduct) {
        let updatedProduct : Product = {
          id;
          name;
          category;
          description;
          origin;
          destination;
          price;
          isActive = existingProduct.isActive;
          createdAt = existingProduct.createdAt;
        };
        products.add(id, updatedProduct);
      };
    };
  };

  public shared ({ caller }) func deleteProduct(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        let updatedProduct : Product = {
          id = product.id;
          name = product.name;
          category = product.category;
          description = product.description;
          origin = product.origin;
          destination = product.destination;
          price = product.price;
          isActive = false;
          createdAt = product.createdAt;
        };
        products.add(id, updatedProduct);
      };
    };
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    inquiries.values().toArray().sort();
  };

  public shared ({ caller }) func deleteInquiry(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    if (not inquiries.containsKey(id)) {
      Runtime.trap("Inquiry not found");
    };
    inquiries.remove(id);
  };

  // Image management
  public shared ({ caller }) func addProductImage(productId : Nat, blobId : Blob, fileName : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?_) {
        let image : ImageMeta = {
          id = nextImageId;
          productId;
          blobId;
          fileName;
          uploadedAt = Time.now();
        };
        images.add(nextImageId, image);
        nextImageId += 1;
      };
    };
  };

  public query ({ caller }) func getImagesByProduct(productId : Nat) : async [ImageMeta] {
    images.values().toArray().filter(func(image) { image.productId == productId });
  };

  public shared ({ caller }) func deleteImage(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    if (not images.containsKey(id)) {
      Runtime.trap("Image not found");
    };
    images.remove(id);
  };
};
