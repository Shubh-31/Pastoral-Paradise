"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { userWiseBookingDetails } from "@/lib/lisitng";
import { format } from "date-fns";

const Page = () => {
  const [userBookings, setUserBookings] = useState([]);

  useEffect(() => {
    const fetchUserTrips = async () => {
      try {
        const userInfoString = sessionStorage.getItem("userInfo");

        if (!userInfoString) return;
        const userInfo = JSON.parse(userInfoString);
        const emailid = userInfo?.emailid;
        if (!emailid) return;

        const response = await userWiseBookingDetails(emailid);

        if (
          response?.status === true &&
          response?.returnMessage === "Record Fatch Successfully." &&
          response?.responseCode === "200"
        ) {
          setUserBookings(response.data);
        }
      } catch (error) {
        console.error("Error fetching user trips:", error);
      }
    };

    fetchUserTrips();
  }, []);

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-6">My Trips</h1>

        {userBookings.length === 0 ? (
          <p className="text-gray-500">No bookings found.</p>
        ) : (
          <div className="grid gap-6">
            {userBookings.map((booking) => (
              <div
                key={booking.bookingId}
                className="shadow-lg rounded-lg p-6 bg-green-50"
              >
                <div className="flex flex-col lg:flex-row lg:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">
                      Booking ID: {booking.bookingId}
                    </h2>
                    {/* <p className="text-gray-600">
                      Farmhouse Code:{" "}
                      <span className="font-medium">
                        {booking.farmhouseCode}
                      </span>
                    </p> */}
                    <p className="text-gray-600">
                      Check-in:{" "}
                      <span className="font-medium">
                        {format(
                          new Date(booking.checkinDatetime),
                          "dd MMM yyyy"
                        )}
                      </span>
                    </p>
                    <p className="text-gray-600">
                      Check-out:{" "}
                      <span className="font-medium">
                        {format(
                          new Date(booking.checkoutDatetime),
                          "dd MMM yyyy"
                        )}
                      </span>
                    </p>
                    <p className="text-gray-600">
                      Days:{" "}
                      <span className="font-medium">
                        {booking.numberOfDays}
                      </span>
                    </p>
                    <p className="text-gray-600">
                      Status:{" "}
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                          booking.isbookingConfirm === "BOOKED"
                            ? "bg-green-200 text-green-700"
                            : booking.isbookingConfirm === "PENDING"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {booking.isbookingConfirm}
                      </span>
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-gray-800 font-semibold">Guest Info</p>
                    <p className="text-gray-600">
                      Name:{" "}
                      <span className="font-semibold"> {booking.name} </span>
                    </p>
                    <p className="text-gray-600">
                      Mobile: {booking.mobileNumber}
                    </p>
                    <p className="text-gray-600">Email: {booking.emailID}</p>
                    <p className="text-gray-600">
                      Guests:{" "}
                      <span className="font-semibold">
                        {booking.totalNumberofGuest}
                      </span>
                    </p>
                    <p className="text-gray-600 text-sm">
                      Adults: {booking.numberofAdults}, Children:{" "}
                      {booking.numberofChildrens}, Infants:{" "}
                      {booking.numberofInfants}, Pets: {booking.numberofPets}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-800 font-semibold mb-4">Payment</p>
                    <p className="text-gray-600">
                      Amount:{" "}
                      <span className="text-green-700">
                        ₹{booking.totalBookingPrice}{" "}
                      </span>
                    </p>
                    {/* <p className="text-gray-600">Tax: ₹{booking.taxAmount}</p> */}
                  </div>
                </div>

                {/* <div className="mt-4 text-sm text-gray-500">
                  <p>
                    Address: {booking.address}, {booking.city}, {booking.state}{" "}
                    - {booking.pincode}
                  </p>
                </div> */}
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Page;
