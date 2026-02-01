"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppStore } from "@/store/store";
import FormInput from "@/components/common/FormInput";
import { createBookingAPI } from "@/lib/lisitng";
import SuccessModal from "@/components/common/SuccessModal";
import { toast } from "react-hot-toast";

const BookPage = () => {
  const { bookingDetails, currentListing, setBookingDetails } = useAppStore();
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [queryOwnerUserId, setQueryOwnerUserId] = useState(null);

  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams) {
      setQueryOwnerUserId(searchParams.get("ownerUserid"));
    }
  }, [searchParams]);

  useEffect(() => {
    if (!bookingDetails || !currentListing) {
      router.back();
    }
  }, [bookingDetails, currentListing, router]);

  if (!bookingDetails || !currentListing) return null;

  const days = bookingDetails?.numberOfDays || 0;
  const pricePerNight = currentListing?.farmBookingPrice || 0;
  const subtotal = pricePerNight * days;
  const taxes = Math.round(subtotal * 0.18);
  const total = subtotal + taxes;

  const formatDateWithFixedTime = (isoString, type) => {
    if (!isoString) return "";

    const date = new Date(isoString);

    const formattedDate = date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });

    const time = type === "checkin" ? "12:00 PM" : "11:00 AM";

    return `${formattedDate} at ${time}`;
  };

  const handleContinue = async () => {
    const ownerUserId =
      sessionStorage.getItem("farmhouseOwnerUserId") || queryOwnerUserId;

    if (!ownerUserId) {
      toast.error("Owner ID not found. Please try again.");
      return;
    }

    const updatedBookingDetails = {
      ...bookingDetails,
      emailID: email,
      name: fullName,
      mobileNumber: phoneNumber,
      address,
      city,
      state,
      pincode,
      totalBookingPrice: total,
      taxAmount: taxes,
      task: "INS",
      ownerUserid: ownerUserId,
    };

    setBookingDetails(updatedBookingDetails);

    const bookingData = await createBookingAPI(updatedBookingDetails);

    if (bookingData?.status === true) {
      setShowSuccessModal(true);
      sessionStorage.setItem("bookingCompleted", "true");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-16">
      <div className="lg:col-span-2 space-y-6">
        <h1 className="text-2xl font-semibold">Request to book</h1>
        <hr className="border border-amber-600" />

        <div className="rounded-lg p-4 space-y-2">
          <h2 className="font-medium text-lg">Your Trip Details</h2>

          <div>
            <p className="text-sm font-medium">Dates</p>
            <p className="text-sm text-gray-600">
              {formatDateWithFixedTime(
                bookingDetails.checkinDatetime,
                "checkin"
              )}
              <br />
              to{" "}
              {formatDateWithFixedTime(
                bookingDetails.checkoutDatetime,
                "checkout"
              )}
            </p>
          </div>

          <div className="mt-2">
            <p className="text-sm font-medium">Guests</p>
            <p className="text-sm text-gray-600 font-semibold">
              {bookingDetails.totalNumberofGuest || 1} guest
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-medium">
            Provide Your Details for booking
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleContinue();
            }}
          >
            <div className="flex flex-col gap-5">
              <FormInput
                name="email"
                placeholder="Email"
                type="email"
                value={email}
                setValue={setEmail}
                required
              />
              <FormInput
                name="fullName"
                placeholder="Full Name"
                value={fullName}
                setValue={setFullName}
                required
              />
              <FormInput
                name="phoneNumber"
                placeholder="Enter 10 digit Phone Number"
                value={phoneNumber}
                setValue={setPhoneNumber}
                required
              />
              <FormInput
                name="address"
                placeholder="Your Address"
                value={address}
                setValue={setAddress}
                required
              />
              <FormInput
                name="city"
                placeholder="City"
                value={city}
                setValue={setCity}
                required
              />
              <FormInput
                name="state"
                placeholder="State"
                value={state}
                setValue={setState}
                required
              />
              <FormInput
                name="pincode"
                placeholder="Pincode"
                value={pincode}
                setValue={setPincode}
                required
              />
            </div>

            <div className="mt-5 space-y-2">
              <p className="text-xs text-gray-500">
                We will call and mail you to confirm your booking.
              </p>
              <button
                type="submit"
                className="w-full bg-pastoral-theme-color text-white font-semibold py-3 rounded"
              >
                Continue
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="border border-amber-700 rounded-lg p-4 shadow-2xl">
        <p className="text-2xl font-semibold mb-2">{currentListing.farmName}</p>

        <p>
          <strong>Location:</strong> {currentListing.address1},{" "}
          {currentListing.address2}
        </p>
        <p>
          <strong>City:</strong> {currentListing.city}, {currentListing.pinCode}
        </p>
        <p>
          <strong>State:</strong> {currentListing.state}
        </p>

        <div className="border-t mt-4 pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <p>
              ₹{pricePerNight} x {days} night{days > 1 ? "s" : ""}
            </p>
            <p className="text-green-500">₹{subtotal}</p>
          </div>

          <div className="flex justify-between text-sm">
            <p>Taxes</p>
            <p>₹{taxes}</p>
          </div>

          <div className="flex justify-between text-base font-semibold border-t pt-2">
            <p>Total (INR)</p>
            <p className="text-green-600">₹{total}</p>
          </div>
        </div>
      </div>

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
      />
    </div>
  );
};

export default BookPage;
