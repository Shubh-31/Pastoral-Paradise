"use client";

import React, { useState, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { searchQueryAPI } from "@/lib/lisitng";
import { useAppStore } from "@/store/store";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

const SearchInput = () => {
  const [farmhouseTitle, setFarmhouseTitle] = useState("");
  const [state, setState] = useState("");
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const checkOutRef = useRef(null);
  const router = useRouter();
  const { setQueryResult } = useAppStore();

  const blockTyping = (e) => e.preventDefault();

  const handleTextInput = (value) =>
    value.replace(/[^a-zA-Z0-9\s]/g, "");

  const searchQuery = async () => {
    if (!farmhouseTitle && !state && !checkInDate && !checkOutDate) {
      toast.error("Please enter at least one search field");
      return;
    }

    try {
      const response = await searchQueryAPI(
        state || null,  
        farmhouseTitle || null,
        checkInDate?.toISOString() || null,
        checkOutDate?.toISOString() || null
      );

      setQueryResult(response);
      router.push("/query-results");
    } catch {
      toast.error("Search failed");
    }
  };

  return (
    <div className="flex flex-wrap md:flex-nowrap gap-3 items-center p-4 bg-gray-50 rounded-xl w-full max-w-7xl text-sm">
      {/* Farmhouse */}
      <input
        type="text"
        value={farmhouseTitle}
        onChange={(e) => setFarmhouseTitle(handleTextInput(e.target.value))}
        placeholder="Farmhouse Title"
        className="flex-1 min-w-[180px] p-2 border rounded-md"
      />

      {/* ✅ Check-in */}
      <DatePicker
        selected={checkInDate}
        minDate={new Date()}
        dateFormat="dd-MM-yyyy"
        placeholderText="Check-in"
        onKeyDown={blockTyping}
        onChange={(date) => {
          setCheckInDate(date);

          if (checkOutDate && checkOutDate < date) {
            setCheckOutDate(null);
          }

          // auto-focus checkout
          setTimeout(() => {
            checkOutRef.current?.setFocus();
          }, 150);
        }}
        className="flex-1 min-w-[150px] p-2 border rounded-md cursor-pointer"
      />

      {/* ✅ Check-out */}
      <DatePicker
        ref={checkOutRef}
        selected={checkOutDate}
        minDate={checkInDate || new Date()}
        dateFormat="dd-MM-yyyy"
        placeholderText="Check-out"
        onKeyDown={blockTyping}
        onChange={(date) => setCheckOutDate(date)}
        className="flex-1 min-w-[150px] p-2 border rounded-md cursor-pointer"
      />

      {/* State */}
      <input
        type="text"
        value={state}
        onChange={(e) => setState(handleTextInput(e.target.value))}
        placeholder="State"
        className="flex-1 min-w-[140px] p-2 border rounded-md"
      />

      <button
        onClick={searchQuery}
        className="bg-pastoral-theme-color text-white px-5 py-2 rounded-md"
      >
        Search
      </button>
    </div>
  );
};

export default SearchInput;
