import { useImmer } from "use-immer";
import { useState } from "react";

export default function UserProfileWithImmer() {
  const [userProfile, updateUserProfile] = useImmer({
    name: "John Doe",
    email: "john.doe@example.com",
    contactDetails: {
      phone: "123-456-7890",
      address: "123 Main St, Seattle, WA",
    },
    preferences: {
      newsletter: true,
      notifications: true,
    },
  });

  const updateContactDetails = (phone, address) => {
    updateUserProfile((draft) => {
      draft.contactDetails.phone = phone;
      draft.contactDetails.address = address;
    });
  };

  const toggleNewsletterSubscription = () => {
    updateUserProfile((draft) => {
      draft.preferences.newsletter = !draft.preferences.newsletter;
    });
  };

  const [phoneInput, setPhoneInput] = useState(userProfile.contactDetails.phone);
  const [addressInput, setAddressInput] = useState(userProfile.contactDetails.address);

  return (
    <div className="p-4 max-w-lg mx-auto rounded-xl shadow bg-gray-50">
      <h2 className="text-xl font-bold mb-3">User Profile with Immer</h2>

      <div className="mb-2">
        <p><strong>Name:</strong> {userProfile.name}</p>
        <p><strong>Email:</strong> {userProfile.email}</p>
        <p><strong>Phone:</strong> {userProfile.contactDetails.phone}</p>
        <p><strong>Address:</strong> {userProfile.contactDetails.address}</p>
        <p><strong>Newsletter:</strong> {userProfile.preferences.newsletter ? "Subscribed" : "Unsubscribed"}</p>
        <p><strong>Notifications:</strong> {userProfile.preferences.notifications ? "Enabled" : "Disabled"}</p>
      </div>

      <div className="mb-2">
        <input
          className="border p-2 rounded w-full mb-2"
          onChange={(e) => setPhoneInput(e.target.value)}
          placeholder="Enter, e.g. 123-456-7890"
        />
        <input
          className="border p-2 rounded w-full mb-2"
          onChange={(e) => setAddressInput(e.target.value)}
          placeholder="Enter e.g. 456 Ave N, WA"
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
          onClick={() => updateContactDetails(phoneInput, addressInput)}
        >
          Update Contact
        </button>
        <button
          className="bg-green-500 text-white px-4 py-2 rounded"
          onClick={toggleNewsletterSubscription}
        >
          Toggle Newsletter
        </button>
      </div>
    </div>
  );
}
