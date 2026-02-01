"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Heart, PlusCircle, MapPin } from "lucide-react";
import { useAppStore } from "@/store/store";
import {
  addToWishlistAPI,
  deleteListingAPI,
  makeFavourite,
} from "@/lib/lisitng";
import { toast, Toaster } from "react-hot-toast";
import Spinner from "./common/Spinner";
import { useMemo, useState } from "react";

const ListingCard = ({
  data,
  imagePaths = [],
  isMyListing = false,
  onDelete = () => {},
}) => {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);

  const {
    wishlist,
    favourites,
    addWishlistItem,
    removeWishlistItem,
    addFavourite,
    removeFavourite,
  } = useAppStore();

  const userInfo =
    typeof window !== "undefined"
      ? JSON.parse(sessionStorage.getItem("userInfo") || "{}")
      : {};
  const userId = userInfo?.userId;
  const isAdmin = userInfo?.userRole === "admin";

  /** ---------------- DERIVED STATE ---------------- */
  const wishlistItem = useMemo(
    () => wishlist.find((item) => item.farmHouseCode === data?.farmHouseCode),
    [wishlist, data?.farmHouseCode]
  );

  const favouriteItem = useMemo(
    () => favourites.find((item) => item.farmHouseCode === data?.farmHouseCode),
    [favourites, data?.farmHouseCode]
  );

  const isWishlisted = !!wishlistItem;
  const isFavourite = !!favouriteItem;

  /** ---------------- ACTIONS ---------------- */
  const toggleWishlist = async () => {
    if (!userId) {
      toast.error("Login to manage Wishlist");
      return;
    }

    try {
      if (isWishlisted) {
        await addToWishlistAPI(
          data.farmHouseCode,
          userId,
          "INACTIVE",
          "DELETE",
          wishlistItem.wishlistId
        );
        removeWishlistItem(data.farmHouseCode);
        toast.success("Removed from Wishlist");
      } else {
        const res = await addToWishlistAPI(
          data.farmHouseCode,
          userId,
          "ACTIVE",
          "INS",
          null
        );
        addWishlistItem({
          farmHouseCode: data.farmHouseCode,
          wishlistId: res?.wishlistId,
        });
        toast.success("Added to Wishlist");
      }
    } catch {
      toast.error("Wishlist update failed");
    }
  };

  const toggleFavourite = async () => {
    if (!userId) {
      toast.error("Login to manage Favourites");
      return;
    }

    try {
      if (isFavourite) {
        await makeFavourite(
          data.farmHouseCode,
          userId,
          "INACTIVE",
          "DELETE",
          favouriteItem.favouriteId
        );
        removeFavourite(data.farmHouseCode);
        toast.success("Removed from Favourites");
      } else {
        const res = await makeFavourite(data.farmHouseCode, userId,"ACTIVE", "INS");
        addFavourite({
          farmHouseCode: data.farmHouseCode,
          favouriteId: res?.data?.[0]?.favouriteId,
        });
        toast.success("Added to Favourites");
      }
    } catch {
      toast.error("Favourite update failed");
    }
  };

  const handleNavigation = () => {
    setIsNavigating(true);
    router.push(`/listing/${data.farmHouseCode}`);
  };

  const deleteListing = async (e) => {
    e.stopPropagation();
    if (!confirm("Delete this listing?")) return;

    const res = await deleteListingAPI({
      farmHouseCode: data.farmHouseCode,
    });

    if (res?.status) onDelete(data.farmHouseCode);
    else toast.error("Delete failed");
  };

  /** ---------------- UI ---------------- */
  return (
    <div className="flex flex-col items-center gap-1">
      {isNavigating ? (
        <div className="w-64 h-56 flex items-center justify-center">
          <Spinner />
        </div>
      ) : (
        <div className="cursor-pointer">
          <div className="relative w-64 h-56 rounded-lg shadow-sm hover:shadow-xl overflow-hidden">
            {(imagePaths.length
              ? imagePaths
              : ["/home/defaultFarmImage.jpg"]
            ).map((src, i) => (
              <Image
                key={i}
                src={src}
                alt="listing"
                width={300}
                height={300}
                className="object-cover rounded-lg"
                onClick={handleNavigation}
              />
            ))}

            {!isAdmin && (
              <>
                <div
                  className="absolute top-2 left-2 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist();
                  }}
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isWishlisted
                        ? "fill-red-400 text-red-400"
                        : "fill-gray-400 text-white"
                    }`}
                  />
                </div>

                <div
                  className="absolute top-2 right-2 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavourite();
                  }}
                >
                  <PlusCircle
                    className={`w-6 h-6 ${
                      isFavourite
                        ? "fill-red-400 text-black"
                        : "fill-gray-400 text-white"
                    }`}
                  />
                </div>
              </>
            )}
          </div>

          <h3 className="mt-2 text-lg font-semibold capitalize line-clamp-2">
            {data?.farmName}
          </h3>

          <span className="font-bold text-gray-600">
            ₹ {data?.farmBookingPrice}
          </span>

          <div className="flex items-center gap-1 text-sm">
            <MapPin className="w-4 h-4" />
            {data?.city}, {data?.state}
          </div>
        </div>
      )}

      {isMyListing && (
        <button
          className="bg-pastoral-gradient py-3 mt-5 text-white rounded-md w-70"
          onClick={deleteListing}
        >
          Delete
        </button>
      )}

      <Toaster position="top-right" />
    </div>
  );
};

export default ListingCard;
