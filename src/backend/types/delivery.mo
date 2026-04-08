import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type DeliveryStatus = {
    #pending;
    #completed;
    #failed;
  };

  public type SignatureStatus = {
    #signed : Storage.ExternalBlob;
    #declined;
    #pending;
  };

  public type Delivery = {
    id : Common.DeliveryId;
    orderId : Text;
    customerName : Text;
    address : Text;
    var status : DeliveryStatus;
    var proofPhoto : ?Storage.ExternalBlob;
    var signatureStatus : SignatureStatus;
    var notes : Text;
    assignedTo : Common.UserId;
    createdAt : Common.Timestamp;
    var completedAt : ?Common.Timestamp;
  };

  public type DeliveryPublic = {
    id : Common.DeliveryId;
    orderId : Text;
    customerName : Text;
    address : Text;
    status : DeliveryStatus;
    proofPhoto : ?Storage.ExternalBlob;
    signatureStatus : SignatureStatus;
    notes : Text;
    assignedTo : Common.UserId;
    createdAt : Common.Timestamp;
    completedAt : ?Common.Timestamp;
  };

  public type DeliveryInput = {
    orderId : Text;
    customerName : Text;
    address : Text;
    assignedTo : Common.UserId;
  };

  public type CompleteDeliveryInput = {
    deliveryId : Common.DeliveryId;
    proofPhoto : ?Storage.ExternalBlob;
    signatureStatus : SignatureStatus;
    notes : Text;
  };

  public type DeliveryStats = {
    total : Nat;
    completed : Nat;
    pending : Nat;
    failed : Nat;
    completionRate : Nat;
  };
};
