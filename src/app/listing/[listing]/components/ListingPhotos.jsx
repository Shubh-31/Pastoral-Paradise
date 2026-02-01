"use client";
import { url } from "@/lib/http";
import { useAppStore } from "@/store/store";
import Image from "next/image";
import React, { useEffect, useState, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const ListingPhotos = () => {
  const { imageListings } = useAppStore();
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentImageSrc =
    imageListings.length > 0
      ? `${url}${imageListings[currentPhoto].imagePath}`
      : "/home/defaultFarmImage.jpg";

  const handleImageClick = () => {
    if (imageListings.length > 0) {
      setIsFullscreen(true);
    }
  };

  const handleCloseFullscreen = () => setIsFullscreen(false);

  const handleNext = () => {
    setCurrentPhoto((prev) => (prev + 1) % imageListings.length);
  };

  const handlePrev = () => {
    setCurrentPhoto((prev) =>
      prev === 0 ? imageListings.length - 1 : prev - 1
    );
  };

  const handleKeyDown = useCallback(
    (e) => {
      if (isFullscreen) {
        if (e.key === "Escape") handleCloseFullscreen();
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
      }
    },
    [isFullscreen]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (imageListings.length === 0) {
    return (
      <div className="text-center text-gray-500 text-sm sm:text-base">
        No images available.
      </div>
    );
  }

  return (
    <div className="flex gap-5 flex-col">
      {/* Main Image */}
      <div
        className="relative w-full h-[60vh] cursor-pointer"
        onClick={handleImageClick}
      >
        <Image
          alt="listing"
          fill
          src={currentImageSrc}
          className="object-cover rounded-lg"
        />
      </div>

      {/* Thumbnail Gallery */}
      {imageListings.length > 1 && (
        <ul className="flex gap-5 flex-wrap">
          {imageListings.map((photo, index) => (
            <li
              key={photo.imageId}
              className={`relative w-24 h-20 sm:w-32 sm:h-24 cursor-pointer border-2 ${
                currentPhoto === index
                  ? "border-pastoral-dark-green"
                  : "border-transparent"
              } rounded-md`}
              onClick={() => setCurrentPhoto(index)}
            >
              <Image
                src={`${url}${photo.imagePath}`}
                fill
                alt={`thumbnail-${index}`}
                className="object-cover rounded-md"
              />
            </li>
          ))}
        </ul>
      )}

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-[1000] flex justify-center items-center">
          <div className="relative w-[90%] max-w-6xl h-[90vh]">
            <Image
              src={currentImageSrc}
              alt="fullscreen image"
              fill
              className="object-contain"
            />

            {/* Close Button */}
            <button
              onClick={handleCloseFullscreen}
              className="absolute top-4 right-4 bg-white rounded-full p-1 shadow-lg cursor-pointer"
            >
              <X className="w-6 h-6 text-black hover:text-red-600" />
            </button>

            {/* Navigation Arrows */}
            {imageListings.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white rounded-full p-1 shadow-md"
                >
                  <ChevronLeft className="w-6 h-6 text-black" />
                </button>

                <button
                  onClick={handleNext}
                  className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white rounded-full p-1 shadow-md"
                >
                  <ChevronRight className="w-6 h-6 text-black" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ListingPhotos;
