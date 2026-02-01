"use client";

import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";
import { getBookings, updateBookingDetails } from "@/lib/lisitng";
import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Page = () => {
  const [allBookings, setAllBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [bookingStatusFilter, setBookingStatusFilter] = useState("ALL");
  const [farmhouseFilter, setFarmhouseFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("ALL");
  const [bookingIdSearch, setBookingIdSearch] = useState("");


  useEffect(() => {
    getAllBookings();
  }, []);

  const getAllBookings = async () => {
    const farmhouseOwnerUserId = sessionStorage.getItem("farmhouseOwnerUserId");

    const response = await getBookings(
      null,
      farmhouseOwnerUserId,
      null,
      null,
      null,
      null
    );

    if (
      response?.status === true &&
      response?.returnMessage === "Record Fatch Successfully." &&
      response?.responseCode === "200"
    ) {
      const bookings = response.data || [];
      if (bookings.length === 0) {
        toast.error("No Bookings found for you.");
      }
      setAllBookings(bookings);
      setFilteredBookings(bookings);
    } else {
      toast.error("Failed to Fetch Your Booking.");
    }
  };

  const updateBookingStatus = async (bookingId, newStatus) => {
    const bookingToUpdate = filteredBookings.find(
      (b) => b.bookingId === bookingId
    );
    if (!bookingToUpdate) return;

    const response = await updateBookingDetails(
      bookingToUpdate.farmhouseCode,
      bookingToUpdate.bookingId,
      newStatus, // isbookingConfirm updated here
      "",
    );

    if (response?.status === true) {
      toast.success("Booking status updated!");
      // Update local state
      setFilteredBookings((prev) =>
        prev.map((b) =>
          b.bookingId === bookingId ? { ...b, isbookingConfirm: newStatus } : b
        )
      );
    } else {
      toast.error("Failed to update booking status.");
    }
  };
  


  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const bookingStatuses = ["ALL", "PENDING", "BOOKED", "CANCELLED", "REJECTED"];
  const dateFilters = ["ALL", "LAST_WEEK", "LAST_MONTH"];

  const getUniqueFarmhouseNames = () => {
    const names = new Set(allBookings.map((b) => b.farmhouseName));
    return ["ALL", ...Array.from(names)];
  };

  const applyFilters = () => {
    let filtered = [...allBookings];

    if (bookingIdSearch.trim() !== "") {
      const search = bookingIdSearch.trim().toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.bookingId && item.bookingId.toLowerCase().includes(search)
      );
    }
    
    

    if (bookingStatusFilter !== "ALL") {
      filtered = filtered.filter(
        (item) => item.isbookingConfirm === bookingStatusFilter
      );
    }

    if (farmhouseFilter !== "ALL") {
      filtered = filtered.filter(
        (item) => item.farmhouseName === farmhouseFilter
      );
    }

    if (dateFilter !== "ALL") {
      const now = new Date();
      const cutoffDate =
        dateFilter === "LAST_WEEK"
          ? new Date(now.setDate(now.getDate() - 7))
          : new Date(now.setMonth(now.getMonth() - 1));

      filtered = filtered.filter((item) => {
        const checkIn = new Date(item.checkinDatetime);
        return checkIn >= cutoffDate;
      });
    }

    setFilteredBookings(filtered);
  };

  useEffect(() => {
    applyFilters();
  }, [
    bookingStatusFilter,
    farmhouseFilter,
    dateFilter,
    bookingIdSearch,
    allBookings,
  ]);
  


  const getStatusClass = (status) => {
    switch (status) {
      case "PENDING":
        return "text-yellow-600";
      case "BOOKED":
        return "text-green-600";
      case "CANCELLED":
        return "text-red-300";
      case "REJECTED":
        return "text-red-600";
      default:
        return "text-gray-700";
    }
  };

  return (
    <>
      <Navbar />
      <Toaster />

      <div className="p-4 max-w-8xl mx-auto">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
          <div>
            <label className="mr-2 font-medium border-gray-200">
              Booking Status:
            </label>
            <select
              className="border border-gray-200 px-3 py-2 rounded cursor-pointer"
              value={bookingStatusFilter}
              onChange={(e) => setBookingStatusFilter(e.target.value)}
            >
              {bookingStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mr-2 font-medium border-gray-200">
              Search Your Farmhouses:
            </label>
            <select
              className="border border-gray-200 px-3 py-2 rounded cursor-pointer"
              value={farmhouseFilter}
              onChange={(e) => setFarmhouseFilter(e.target.value)}
            >
              {getUniqueFarmhouseNames().map((name) => (
                <option
                  key={name}
                  value={name}
                  className="bg-white cursor-pointer"
                >
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mr-2 font-medium">Date:</label>
            <select
              className="border border-gray-200 px-3 py-2 rounded hover:cursor-pointer"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="ALL" className="text-md font-medium">
                All Time
              </option>
              <option value="LAST_WEEK" className="text-md font-medium">
                Last Week
              </option>
              <option value="LAST_MONTH" className="text-md font-medium">
                Last Month
              </option>
            </select>
          </div>

          <div>
            <label className="mr-2 font-medium">Booking ID:</label>
            <input
              type="text"
              placeholder="Search Booking ID"
              className="border border-gray-200 px-3 py-2 rounded"
              value={bookingIdSearch}
              onChange={(e) => setBookingIdSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Bookings Table */}
        {filteredBookings.length === 0 ? (
          <p className="text-center text-gray-600">No bookings found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table-auto w-full text-sm border border-gray-300">
              <thead className="bg-blue-900 text-left text-white uppercase">
                <tr>
                  <th className="p-2 border-t border-b">Booking ID</th>
                  <th className="p-2 border-t border-b">Farmhouse Name</th>
                  <th className="p-2 border-t border-b">Check In</th>
                  <th className="p-2 border-t border-b">Check Out</th>
                  <th className="p-2 border-t border-b">Total Price</th>
                  <th className="p-2 border-t border-b">Guests</th>
                  <th className="p-2 border-t border-b">Mobile</th>
                  <th className="p-2 border-t border-b">Email</th>
                  <th className="p-2 border-t border-b">State</th>
                  <th className="p-2 border-t border-b">Booking Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking, index) => (
                  <tr
                    key={`${booking.bookingId}-${index}`}
                    className="hover:bg-blue-100 bg-blue-50"
                  >
                    <td className="p-3 border-t border-b">
                      {booking.bookingId}
                    </td>
                    <td className="p-3 border-t border-b">
                      {booking.farmhouseName}
                    </td>
                    <td className="p-3 border-t border-b">
                      {formatDate(booking.checkinDatetime)}
                    </td>
                    <td className="p-3 border-t border-b">
                      {formatDate(booking.checkoutDatetime)}
                    </td>
                    <td className="p-3 border-t border-b font-semibold">
                      ₹ {booking.totalBookingPrice}
                    </td>
                    <td className="p-3 border-t border-b">
                      {booking.totalNumberofGuest}
                    </td>
                    <td className="p-3 border-t border-b">
                      {booking.mobileNumber}
                    </td>
                    <td className="p-3 border-t border-b">{booking.emailID}</td>
                    <td className="p-3 border-t border-b">{booking.state}</td>
                    <td className="p-3 border-t border-b font-semibold">
                      <select
                        value={booking.isbookingConfirm}
                        className={`bg-white border px-2 py-1 rounded font-semibold ${getStatusClass(
                          booking.isbookingConfirm
                        )}`}
                        onChange={(e) =>
                          updateBookingStatus(booking.bookingId, e.target.value)
                        }
                      >
                        <option value={booking.isbookingConfirm}>
                          {booking.isbookingConfirm}
                        </option>
                        {["PENDING", "BOOKED", "CANCELLED", "REJECTED"]
                          .filter(
                            (status) => status !== booking.isbookingConfirm
                          )
                          .map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Page;
