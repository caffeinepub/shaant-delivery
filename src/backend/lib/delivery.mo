import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import DeliveryTypes "../types/delivery";

module {
  public func toPublic(d : DeliveryTypes.Delivery) : DeliveryTypes.DeliveryPublic {
    {
      id = d.id;
      orderId = d.orderId;
      customerName = d.customerName;
      address = d.address;
      status = d.status;
      proofPhoto = d.proofPhoto;
      signatureStatus = d.signatureStatus;
      notes = d.notes;
      assignedTo = d.assignedTo;
      createdAt = d.createdAt;
      completedAt = d.completedAt;
    };
  };

  public func new(id : Common.DeliveryId, input : DeliveryTypes.DeliveryInput) : DeliveryTypes.Delivery {
    {
      id;
      orderId = input.orderId;
      customerName = input.customerName;
      address = input.address;
      var status = #pending;
      var proofPhoto = null;
      var signatureStatus = #pending;
      var notes = "";
      assignedTo = input.assignedTo;
      createdAt = Time.now();
      var completedAt = null;
    };
  };

  public func filterByStatus(
    deliveries : List.List<DeliveryTypes.Delivery>,
    status : DeliveryTypes.DeliveryStatus,
  ) : [DeliveryTypes.DeliveryPublic] {
    deliveries.filter(func(d) { d.status == status }).map<DeliveryTypes.Delivery, DeliveryTypes.DeliveryPublic>(toPublic).toArray();
  };

  public func searchDeliveries(
    deliveries : List.List<DeliveryTypes.Delivery>,
    searchTerm : Text,
  ) : [DeliveryTypes.DeliveryPublic] {
    let lower = searchTerm.toLower();
    deliveries.filter(func(d) {
      d.orderId.toLower().contains(#text lower) or
      d.customerName.toLower().contains(#text lower)
    }).map<DeliveryTypes.Delivery, DeliveryTypes.DeliveryPublic>(toPublic).toArray();
  };

  public func computeStats(deliveries : List.List<DeliveryTypes.Delivery>) : DeliveryTypes.DeliveryStats {
    let total = deliveries.size();
    var completed = 0;
    var pending = 0;
    var failed = 0;
    deliveries.forEach(func(d) {
      switch (d.status) {
        case (#completed) { completed += 1 };
        case (#pending) { pending += 1 };
        case (#failed) { failed += 1 };
      };
    });
    let completionRate = if (total == 0) 0 else (completed * 100) / total;
    { total; completed; pending; failed; completionRate };
  };

  public func markCompleted(
    deliveries : List.List<DeliveryTypes.Delivery>,
    input : DeliveryTypes.CompleteDeliveryInput,
  ) : Bool {
    switch (deliveries.find(func(d) { d.id == input.deliveryId })) {
      case null { false };
      case (?d) {
        d.status := #completed;
        d.proofPhoto := input.proofPhoto;
        d.signatureStatus := input.signatureStatus;
        d.notes := input.notes;
        d.completedAt := ?Time.now();
        true;
      };
    };
  };

  public func markFailed(
    deliveries : List.List<DeliveryTypes.Delivery>,
    deliveryId : Common.DeliveryId,
  ) : Bool {
    switch (deliveries.find(func(d) { d.id == deliveryId })) {
      case null { false };
      case (?d) {
        d.status := #failed;
        true;
      };
    };
  };
};
