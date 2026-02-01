import React, { useEffect } from "react";
import { useAppStore } from "@/store/store";
import { AmenetiesType } from "@/data/Amenities";

const ListingAmenties = () => {
  const { currentListing } = useAppStore();

  // Flatten AmenetiesType into a single map for easier lookup by id
  const amenitiesMap = AmenetiesType.flatMap((group) => group.data).reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {}
  );

  const availableAmenities = Object.entries(currentListing?.aminities[0] || {})
    .filter(([_, value]) => value)
    .map(([key]) => amenitiesMap[key])
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-2 mb-2">
      <h4 className="text-xl font-semibold">Amenities</h4>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-1.5">
        {availableAmenities.map((amenity) => (
          <li
            key={amenity.id}
            className="border border-gray-300 p-2 rounded-lg flex flex-col items-center justify-center text-center"
          >
            <div className="w-28 h-14 flex items-center justify-center text-[#8a310d]">
              {amenity.svgPath ? (
                <div className="w-14 h-14">{amenity.svgPath}</div>
              ) : (
                <img
                  src={amenity.imgSrc}
                  alt={amenity.name}
                  className="w-14 h-14 object-contain"
                />
              )}
            </div>
            <span className="mt-1 text-base font-semibold">{amenity.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListingAmenties;
