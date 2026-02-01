"use client";

import dynamic from "next/dynamic";
const Navbar = dynamic(() => import("@/components/navbar/Navbar"), {
  ssr: false,
});

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import Footer from "@/components/footer/Footer";
import TripScheduler from "./components/TripScheduler";
import ListingAmenties from "./components/ListingAmenties";
import { MapView } from "./components/MapView";
import { useParams } from "next/navigation";
import { useAppStore } from "@/store/store";
import {
  getListing,
  getAllListingImages,
  getCheckInCheckouts,
} from "@/lib/lisitng";
import { url } from "@/lib/http";

/* ---------------- Helpers ---------------- */

const groupImagesByCategory = (images = []) =>
  images.reduce((acc, img) => {
    const key = img.imageCategory || "others";
    acc[key] = acc[key] || [];
    acc[key].push(img);
    return acc;
  }, {});

/* ---------------- Page ---------------- */

const Page = () => {
  const params = useParams();
  const { setCurrentListing, setCheckInOutDates } = useAppStore();

  const [thumbnailImages, setThumbnailImages] = useState([]);
  const [groupedImages, setGroupedImages] = useState({});
  const [fullscreen, setFullscreen] = useState(false);

  const [visibleCategories, setVisibleCategories] = useState({});
  const categoryRefs = useRef({});

  /* ---------------- Data Fetch ---------------- */

  useEffect(() => {
    const fetchData = async () => {
      const listingRes = await getListing(params.listing);
      const listing = listingRes?.data?.[0];
      setCurrentListing(listing);

      // Thumbnails
      const thumbs = [];
      for (let i = 1; i <= 10; i++) {
        if (listing?.[`farm_ImagePath${i}`]) {
          thumbs.push(`${url}${listing[`farm_ImagePath${i}`]}`);
        }
      }
      setThumbnailImages(thumbs);

      // Other listing images
      const imagesRes = await getAllListingImages({
        farmHouseCode: params.listing,
      });

      const grouped = groupImagesByCategory(imagesRes || []);
      setGroupedImages(grouped);

      // Check-in / check-out dates
      const dates = await getCheckInCheckouts(params.listing);
      setCheckInOutDates(dates?.data || []);
    };

    fetchData();
  }, [params.listing, setCurrentListing, setCheckInOutDates]);

  /* ---------------- Lazy Category Observer ---------------- */

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cat = entry.target.dataset.category;
            setVisibleCategories((prev) => ({ ...prev, [cat]: true }));
          }
        });
      },
      { threshold: 0.25 }
    );

    Object.values(categoryRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [groupedImages]);

  /* ---------------- Render ---------------- */

  return (
    <div>
      <Navbar />

      <div className="px-4 sm:px-8 lg:px-20 pt-8 grid gap-10 lg:grid-cols-[2fr_1fr]">
        {/* Left */}
        <div className="flex flex-col gap-12">
          {/* Thumbnails */}
          {thumbnailImages.length > 0 && (
            <div className="space-y-4">
              <div
                className="relative w-full h-[60vh] cursor-pointer"
                onClick={() => setFullscreen(true)}
              >
                <Image
                  src={thumbnailImages[0]}
                  fill
                  alt="Main Thumbnail"
                  className="object-cover rounded-lg"
                />
              </div>

              <ul className="flex flex-wrap gap-4">
                {thumbnailImages.map((src, index) => (
                  <li
                    key={index}
                    className="relative w-28 h-20 cursor-pointer border rounded-md"
                    onClick={() => setFullscreen(true)}
                  >
                    <Image
                      src={src}
                      fill
                      className="object-cover rounded-md"
                      alt={`thumb-${index}`}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Categorised Images */}
          <div className="space-y-14">
            {Object.entries(groupedImages).map(([category, images]) => (
              <section
                key={category}
                ref={(el) => (categoryRefs.current[category] = el)}
                data-category={category}
              >
                <h3 className="text-lg font-semibold text-gray-600 mb-4 capitalize">
                  {category.replace("_", " ")}
                </h3>

                {visibleCategories[category] ? (
                  <div className="columns-2 sm:columns-3 md:columns-4 gap-4">
                    {images.map((img) => (
                      <div
                        key={img.imageId}
                        className="mb-4 break-inside-avoid cursor-pointer"
                        onClick={() => setFullscreen(true)}
                      >
                        <Image
                          src={`${url}${img.imagePath}`}
                          width={400}
                          height={300}
                          loading="lazy"
                          className="rounded-lg w-full h-auto"
                          alt={category}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-40 bg-gray-100 animate-pulse rounded-lg" />
                )}
              </section>
            ))}
          </div>

          <ListingAmenties />
          <MapView />
        </div>

        {/* Right */}
        <div className="relative">
          <div className="lg:sticky lg:top-24">
            <TripScheduler />
          </div>
        </div>
      </div>

      {/* ---------------- Fullscreen Vertical Gallery ---------------- */}
      {fullscreen && (
        <div className="fixed inset-0 z-[1000] bg-black overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-black flex items-center justify-between px-4 py-3 border-b border-white/10">
            <h2 className="text-white text-lg font-semibold">Photo Gallery</h2>
            <button
              onClick={() => setFullscreen(false)}
              className="bg-white p-2 rounded-full"
            >
              <X />
            </button>
          </div>

          {/* Content */}
          <div className="px-4 sm:px-8 py-8 space-y-12">
            {Object.entries(groupedImages).map(([category, images]) => (
              <section key={category}>
                <h3 className="text-white text-xl font-semibold mb-6 capitalize">
                  {category.replace("_", " ")}
                </h3>

                <div className="space-y-6">
                  {images.map((img) => (
                    <div
                      key={img.imageId}
                      className="relative w-full max-w-5xl mx-auto"
                    >
                      <Image
                        src={`${url}${img.imagePath}`}
                        width={1600}
                        height={900}
                        className="rounded-lg w-full h-auto object-contain"
                        alt={category}
                      />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Page;
