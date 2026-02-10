import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  public type ServiceType = {
    #webDevelopment;
    #digitalMarketing;
    #seoOptimization;
    #consulting;
  };

  public type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    serviceRequested : ServiceType;
    message : Text;
    timestamp : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  var nextSubmissionId = 0;
  let submissions = Map.empty<Nat, ContactSubmission>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile management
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

  // Contact form endpoints
  public query ({ caller }) func getContactSubmission(id : Nat) : async ContactSubmission {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view submissions");
    };

    switch (submissions.get(id)) {
      case (null) { Runtime.trap("Contact request not found") };
      case (?submission) { submission };
    };
  };

  public query ({ caller }) func listContactSubmissions() : async [ContactSubmission] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can list submissions");
    };

    submissions.values().toArray();
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, serviceRequested : ServiceType, message : Text) : async Nat {
    // No authorization check - public contact form accessible to everyone including guests
    let submissionId = nextSubmissionId;
    let submission : ContactSubmission = {
      id = submissionId;
      name;
      email;
      phone;
      serviceRequested;
      message;
      timestamp = Time.now();
    };

    submissions.add(submissionId, submission);
    nextSubmissionId += 1;
    submissionId;
  };

  public shared ({ caller }) func deleteContactSubmission(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete submissions");
    };

    switch (submissions.get(id)) {
      case (null) { Runtime.trap("Submission not found") };
      case (_) {
        submissions.remove(id);
      };
    };
  };
};
