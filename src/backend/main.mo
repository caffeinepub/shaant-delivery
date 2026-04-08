import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import DeliveryTypes "types/delivery";
import ProfileTypes "types/profile";
import DeliveryMixin "mixins/delivery-api";
import ProfileMixin "mixins/profile-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  let deliveries = List.empty<DeliveryTypes.Delivery>();
  let nextDeliveryId : [var Nat] = [var 0];

  let userProfiles = Map.empty<Principal, ProfileTypes.UserProfile>();

  include DeliveryMixin(accessControlState, deliveries, nextDeliveryId);
  include ProfileMixin(accessControlState, userProfiles);
};
