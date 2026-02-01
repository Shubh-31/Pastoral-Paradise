"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useAppStore } from "@/store/store";
import { addListingPhotos, uploadFarmhouseThumbnail } from "@/lib/lisitng";
import { url } from "@/lib/http";
import { toast } from "react-hot-toast";

/* ------------------ CONFIG ------------------ */
const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];

const IMAGE_SECTIONS = [
  { key: "kitchen", label: "Kitchen", required: true },
  { key: "bedroom", label: "Bedroom", required: true },
  { key: "living_room", label: "Living Room", required: true },
  { key: "bathroom", label: "Bathroom", required: true },
  { key: "outdoor", label: "Outdoor", required: true },
  { key: "others", label: "Others", required: false },
];

const emptySlot = {
  file: null,
  preview: null,
  uploadedPath: null,
  progress: 0,
  uploading: false,
};

/* ------------------ COMPONENT ------------------ */
const Photos = ({ setIsValid }) => {
  const { createNewListing } = useAppStore();
  const farmHouseCode = createNewListing?.farmHouseCode;
  const userId = sessionStorage.getItem("farmhouseOwnerUserId");

  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailUploading, setThumbnailUploading] = useState(false);

  const [sectionPhotos, setSectionPhotos] = useState({
    kitchen: [structuredClone(emptySlot), structuredClone(emptySlot)],
    bedroom: [structuredClone(emptySlot), structuredClone(emptySlot)],
    living_room: [structuredClone(emptySlot), structuredClone(emptySlot)],
    bathroom: [structuredClone(emptySlot), structuredClone(emptySlot)],
    outdoor: [structuredClone(emptySlot), structuredClone(emptySlot)],
    others: [structuredClone(emptySlot), structuredClone(emptySlot)],
  });

  /* ------------------ VALIDATION ------------------ */
  useEffect(() => {
    const valid = IMAGE_SECTIONS.filter((s) => s.required).every((s) =>
      sectionPhotos[s.key].every((slot) => slot.uploadedPath)
    );

    setIsValid?.(valid && !!thumbnail);
  }, [sectionPhotos, thumbnail, setIsValid]);

  /* ------------------ COMMON FILE VALIDATION ------------------ */
  const validateFile = (file) => {
    if (!file) return false;
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, JPEG and PNG formats allowed");
      return false;
    }
    if (!farmHouseCode || !userId) {
      toast.error("Missing farmhouse or user info");
      return false;
    }
    return true;
  };

  /* ------------------ SELECT / REPLACE (NO API) ------------------ */
  const handleFileSelect = (file, sectionKey, index) => {
    if (!validateFile(file)) return;

    const preview = URL.createObjectURL(file);

    setSectionPhotos((prev) => {
      const updated = [...prev[sectionKey]];
      updated[index] = {
        ...emptySlot,
        file,
        preview,
      };
      return { ...prev, [sectionKey]: updated };
    });
  };

  /* ------------------ UPLOAD (API HIT) ------------------ */
  const handleUpload = async (sectionKey, index) => {
    const slot = sectionPhotos[sectionKey][index];
    if (!slot?.file) return;

    try {
      setSectionPhotos((prev) => {
        const updated = [...prev[sectionKey]];
        updated[index].uploading = true;
        updated[index].progress = 0;
        return { ...prev, [sectionKey]: updated };
      });

      const res = await addListingPhotos({
        files: [slot.file],
        farmHouseCode,
        userId,
        imageCategory: sectionKey,
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );

          setSectionPhotos((prev) => {
            const updated = [...prev[sectionKey]];
            updated[index].progress = percent;
            return { ...prev, [sectionKey]: updated };
          });
        },
      });

      const backendPath = res?.data?.[0]?.imagePath;
      if (!backendPath) throw new Error();

      setSectionPhotos((prev) => {
        const updated = [...prev[sectionKey]];
        updated[index] = {
          ...updated[index],
          uploadedPath: backendPath,
          uploading: false,
          progress: 100,
        };
        return { ...prev, [sectionKey]: updated };
      });

      toast.success("Image uploaded");
    } catch {
      toast.error("Upload failed");

      setSectionPhotos((prev) => {
        const updated = [...prev[sectionKey]];
        updated[index] = structuredClone(emptySlot);
        return { ...prev, [sectionKey]: updated };
      });
    }
  };

  /* ------------------ THUMBNAIL ------------------ */
  const handleThumbnailUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!validateFile(file)) return;

    const preview = URL.createObjectURL(file);
    setThumbnail(preview);

    try {
      setThumbnailUploading(true);

      const formData = new FormData();
      formData.append("FarmhouseCode", farmHouseCode);
      formData.append("ColumnName", "farm_ImagePath1");
      formData.append("ThumbnailPhoto_path", "");
      formData.append("ThumbnailPhoto", file);

      const res = await uploadFarmhouseThumbnail(formData);
      if (!res?.status) throw new Error();

      toast.success("Thumbnail uploaded");
    } catch {
      toast.error("Thumbnail upload failed");
      setThumbnail(null);
    } finally {
      setThumbnailUploading(false);
    }
  };

  /* ------------------ UI ------------------ */
  return (
    <div className="flex flex-col items-center gap-12 px-5 md:px-10 lg:px-20">
      <h2 className="text-4xl font-semibold text-center">
        Add photos of your farmhouse
      </h2>

      {/* -------- Thumbnail -------- */}
      <div className="flex flex-col items-center">
        <p className="font-medium mb-3">Thumbnail (Required)</p>

        <label className="bg-pastoral-gradient px-5 py-2 text-white rounded-md cursor-pointer">
          {thumbnailUploading ? "Uploading..." : "Upload Thumbnail"}
          <input type="file" hidden onChange={handleThumbnailUpload} />
        </label>

        {thumbnail && (
          <div className="relative h-36 w-[220px] mt-4">
            <Image
              src={thumbnail}
              fill
              className="object-cover rounded-lg"
              alt="Thumbnail"
            />
          </div>
        )}
      </div>

      {/* -------- Sections -------- */}
      {IMAGE_SECTIONS.map((section) => (
        <div key={section.key} className="w-full">
          <h3 className="text-xl font-semibold mb-4">
            {section.label} {section.required && "(2 required)"}
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {sectionPhotos[section.key].map((slot, index) => (
              <div
                key={index}
                className="relative h-36 w-[200px] border rounded-lg flex items-center justify-center"
              >
                {slot.preview || slot.uploadedPath ? (
                  <>
                    <Image
                      src={
                        slot.preview
                          ? slot.preview
                          : `${url}${slot.uploadedPath}`
                      }
                      fill
                      className="object-cover rounded-lg"
                      alt="section"
                      unoptimized
                    />

                    {/* Replace */}
                    <label className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded cursor-pointer">
                      Replace
                      <input
                        type="file"
                        hidden
                        onChange={(e) =>
                          handleFileSelect(
                            e.target.files[0],
                            section.key,
                            index
                          )
                        }
                      />
                    </label>

                    {/* Upload */}
                    {slot.preview && !slot.uploadedPath && (
                      <button
                        disabled={slot.uploading}
                        onClick={() => handleUpload(section.key, index)}
                        className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs px-4 py-1 rounded disabled:opacity-50"
                      >
                        {slot.uploading ? "Uploading..." : "Upload"}
                      </button>
                    )}

                    {/* Progress */}
                    {slot.uploading && (
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-200">
                        <div
                          className="h-full bg-green-500 transition-all"
                          style={{ width: `${slot.progress}%` }}
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <label className="text-sm text-gray-500 cursor-pointer">
                    Select Image
                    <input
                      type="file"
                      hidden
                      onChange={(e) =>
                        handleFileSelect(e.target.files[0], section.key, index)
                      }
                    />
                  </label>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Photos;
