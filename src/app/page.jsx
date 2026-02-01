"use client";

import AuthModal from "@/components/auth/AuthModal";
import Spinner from "@/components/common/Spinner";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";
import ListView from "@/components/views/ListView";
import MapView from "@/components/views/MapView";
import WhatsAppButton from "@/components/WhatsappButton";
import { getAllListings } from "@/lib/lisitng";
import { useAppStore } from "@/store/store";
import React, { useEffect, useState } from "react";

export default function Home() {
  const { authModal, setListings, isMapView } = useAppStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await getAllListings();
        if (response?.data) {
          setListings(response.data);
        }
      } catch (err) {
        console.error("Failed to fetch listings", err);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [setListings]);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gray-50">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="h-screen overflow-auto no-scrollbar bg-gray-50">
      <Navbar />
      {isMapView ? <MapView /> : <ListView />}
      <Footer />
      {authModal === true && <AuthModal />}
      <WhatsAppButton />
    </div>
  );
}
