import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import DeliveryTypes "../types/delivery";
import DeliveryLib "../lib/delivery";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  deliveries : List.List<DeliveryTypes.Delivery>,
  nextDeliveryId : [var Common.DeliveryId],
) {
  // Query: get all deliveries assigned to the caller
  public query ({ caller }) func getMyDeliveries() : async [DeliveryTypes.DeliveryPublic] {
    deliveries.filter(func(d) { Principal.equal(d.assignedTo, caller) }).map<DeliveryTypes.Delivery, DeliveryTypes.DeliveryPublic>(DeliveryLib.toPublic).toArray();
  };

  // Query: filter caller's deliveries by status
  public query ({ caller }) func getMyDeliveriesByStatus(status : DeliveryTypes.DeliveryStatus) : async [DeliveryTypes.DeliveryPublic] {
    deliveries.filter(func(d) {
      Principal.equal(d.assignedTo, caller) and d.status == status
    }).map<DeliveryTypes.Delivery, DeliveryTypes.DeliveryPublic>(DeliveryLib.toPublic).toArray();
  };

  // Query: search deliveries by order ID or customer name
  public query ({ caller }) func searchMyDeliveries(searchTerm : Text) : async [DeliveryTypes.DeliveryPublic] {
    let lower = searchTerm.toLower();
    deliveries.filter(func(d) {
      Principal.equal(d.assignedTo, caller) and
      (d.orderId.toLower().contains(#text lower) or d.customerName.toLower().contains(#text lower))
    }).map<DeliveryTypes.Delivery, DeliveryTypes.DeliveryPublic>(DeliveryLib.toPublic).toArray();
  };

  // Query: get a specific delivery by ID
  public query ({ caller }) func getDelivery(deliveryId : Common.DeliveryId) : async ?DeliveryTypes.DeliveryPublic {
    switch (deliveries.find(func(d) { d.id == deliveryId })) {
      case null { null };
      case (?d) { ?DeliveryLib.toPublic(d) };
    };
  };

  // Query: get delivery stats for caller
  public query ({ caller }) func getMyDeliveryStats() : async DeliveryTypes.DeliveryStats {
    let mine = deliveries.filter(func(d) { Principal.equal(d.assignedTo, caller) });
    DeliveryLib.computeStats(mine);
  };

  // Update: mark delivery as completed with proof
  public shared ({ caller }) func completeDelivery(input : DeliveryTypes.CompleteDeliveryInput) : async Bool {
    // Verify delivery belongs to caller
    switch (deliveries.find(func(d) { d.id == input.deliveryId })) {
      case null { false };
      case (?d) {
        if (not Principal.equal(d.assignedTo, caller)) {
          false;
        } else {
          DeliveryLib.markCompleted(deliveries, input);
        };
      };
    };
  };

  // Update: mark delivery as failed
  public shared ({ caller }) func failDelivery(deliveryId : Common.DeliveryId) : async Bool {
    switch (deliveries.find(func(d) { d.id == deliveryId })) {
      case null { false };
      case (?d) {
        if (not Principal.equal(d.assignedTo, caller)) {
          false;
        } else {
          DeliveryLib.markFailed(deliveries, deliveryId);
        };
      };
    };
  };

  // Update: admin assigns a new delivery
  public shared ({ caller }) func assignDelivery(input : DeliveryTypes.DeliveryInput) : async Common.DeliveryId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can assign deliveries");
    };
    let id = nextDeliveryId[0];
    nextDeliveryId[0] := id + 1;
    let delivery = DeliveryLib.new(id, input);
    deliveries.add(delivery);
    id;
  };

  // Query: admin gets all deliveries
  public query ({ caller }) func getAllDeliveries() : async [DeliveryTypes.DeliveryPublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all deliveries");
    };
    deliveries.map<DeliveryTypes.Delivery, DeliveryTypes.DeliveryPublic>(DeliveryLib.toPublic).toArray();
  };
};
