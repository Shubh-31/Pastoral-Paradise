"use client";
import { Globe, Menu } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import ContextMenu from "../common/ContextMenu";
import { useAppStore } from "@/store/store";
import { useRouter } from "next/navigation";
import SearchInput from "./Search";
import { url } from "@/lib/http";

const Navbar = () => {
  const router = useRouter();
  const { setAuthModal, userInfo, setUserInfo, setAuthMode } = useAppStore();
  const [isContextMenuVisible, setIsContextMenuVisible] = useState(false);
  const triggerRef = useRef(null);
  const [menuCoordinates, setMenuCoordinates] = useState({ x: 0, y: 0 });

  const handleContextMenuToggle = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setMenuCoordinates({
        x: rect.left,
        y: rect.bottom,
      });
    }
    setIsContextMenuVisible((prev) => !prev);
  };

  useEffect(() => {
    const storedUser = sessionStorage.getItem("userInfo");
    console.log(userInfo);
    if (!userInfo && storedUser) {
      try {
        setUserInfo(JSON.parse(storedUser));
      } catch (err) {
        console.error("Failed to parse userInfo from sessionStorage", err);
      }
    }
  }, [userInfo, setUserInfo]);

  const contextMenuOptions = [
    {
      name: "Login",
      callBack: () => {
        setAuthModal(true);
        setAuthMode("login");
        setIsContextMenuVisible(false);
      },
      imgSrc: "/PastoralParadiseIcon/Login.png",
    },
    {
      name: "Sign Up",
      callBack: () => {
        setAuthModal(true);
        setAuthMode("signup");
        setIsContextMenuVisible(false);
      },
      imgSrc: "/PastoralParadiseIcon/SignUp.png",
    },
    {
      name: "Help",
      callBack: () => {
        setIsContextMenuVisible(false);
        router.push("/HelpCenter");
      },
    },
  ];

  const getAuthenticatedContextMenuOptions = () => {
    const role = userInfo?.userRole?.toLowerCase() || "";
    const common = [
      {
        name: "Help",
        callBack: () => {
          setIsContextMenuVisible(false);
          router.push("/HelpCenter");
        },
      },
      {
        name: "Logout",
        callBack: () => {
          setUserInfo(null);
          sessionStorage.removeItem("userInfo");
          setIsContextMenuVisible(false);
          router.push("/");
        },
      },
    ];

    if (role === "user") {
      return [
        {
          name: "Profile",
          callBack: () => {
            setIsContextMenuVisible(false);
            router.push("/profilepage");
          },
        },
        {
          name: "Wishlist",
          callBack: () => {
            setIsContextMenuVisible(false);
            router.push("/wishlist");
          },
        },
        {
          name: "Favourites",
          callBack: () => {
            setIsContextMenuVisible(false);
            router.push("/favourite");
          },
        },
        {
          name: "My Trips",
          callBack: () => {
            setIsContextMenuVisible(false);
            router.push("/usertrips");
          },
        },
        ...common,
      ];
    }

    if (role === "admin") {
      return [
        {
          name: "Add Your Property",
          callBack: () => {
            setIsContextMenuVisible(false);
            router.push("/new-listing");
          },
        },
        {
          name: "Profile",
          callBack: () => {
            setIsContextMenuVisible(false);
            router.push("/profilepage");
          },
        },
        {
          name: "My Listings",
          callBack: () => {
            setIsContextMenuVisible(false);
            router.push("/my-listings");
          },
        },
        {
          name: "Manage Bookings",
          callBack: () => {
            setIsContextMenuVisible(false);
            router.push("/bookings");
          },
        },
        ...common,
      ];
    }

    return [...common];
  };

  return (
    <header className="w-full transition-all duration-300 bg-gray-50 shadow-md mb-4 sticky top-0 z-50 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between w-full px-2 sm:px-4 py-3 gap-2">
        <div
          className="cursor-pointer flex-shrink-0 max-w-[180px] sm:max-w-[220px] md:max-w-[260px] lg:max-w-[300px]"
          onClick={() => router.push("/")}
        >
          <Image
            src="/home/logo.png"
            alt="logo"
            width={200}
            height={200}
            className="w-1/2 h-auto object-contain"
            priority
          />
        </div>

        <div className="flex-grow hidden sm:flex justify-center px-2 w-full">
          <div className="w-full max-w-xl min-w-[200px]">
            <SearchInput />
          </div>
        </div>

        <ul className="flex items-center gap-3 flex-shrink-0">
          {userInfo?.userRole?.toLowerCase() === "admin" && (
            <li
              className="cursor-pointer hidden xl2:block text-sm md:text-base whitespace-nowrap"
              onClick={() => router.push("/new-listing")}
            >
              <span>Add Your Property</span>
            </li>
          )}

          <li
            ref={triggerRef}
            className="flex cursor-pointer items-center gap-2 border border-gray-300 py-2 px-3 rounded-full hover:shadow-xl transition-all duration-500"
            onClick={handleContextMenuToggle}
          >
            <Menu className="text-2xl" />
            {userInfo?.profilePic ? (
              <Image
                src={`${url}${userInfo?.profilePic || "Unavailable"}`}
                alt="Profile"
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
            ) : (
              <span className="flex justify-center bg-black items-center text-white h-7 w-7 text-sm rounded-full">
                {userInfo?.firstName?.charAt(0)?.toUpperCase() || "U"}
              </span>
            )}
          </li>
        </ul>
      </div>

      {/* Context Menu */}
      {isContextMenuVisible && (
        <ContextMenu
          contextMenu={isContextMenuVisible}
          setContextMenu={setIsContextMenuVisible}
          coordinates={menuCoordinates}
          options={
            userInfo ? getAuthenticatedContextMenuOptions() : contextMenuOptions
          }
        />
      )}
    </header>
  );
};

export default Navbar;
