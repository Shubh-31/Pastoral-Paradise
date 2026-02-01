"use client";
import Navbar from "@/components/navbar/Navbar";
import React, { useState, useEffect } from "react";
import { User } from "lucide-react";
import { url } from "@/lib/http";
import { getSingleUserDetails, updateUserProfile } from "@/lib/lisitng";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import DatePicker from "@/components/common/DatePicker";

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chattisgarh",
  "Chandigarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu & Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const genders = ["Male", "Female", "Prefer Not To Say"];

export const Profile = () => {
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    emailid: "",
    password: "",
    userRole: "",
    profilePic: "",
  });

  const [imagePreview, setImagePreview] = useState(null);

  const route = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    userRole: "",
    gender: "",
    dob: "",
    mobile: "",
    phone: "",
    fax: "",
    about: "",
    currentAddress: "",
    ParmanentAddress: "",
    city: "",
    district: "",
    state: "",
    country: "India",
    pincode: "",
    profilePic: null,
    sameAddress: false,
  });

  const [filteredStates, setFilteredStates] = useState(indianStates);

  useEffect(() => {
    getSingleUserDetail();
  }, []);

  const getSingleUserDetail = async () => {
    const userInfoString = sessionStorage.getItem("userInfo");
    if (!userInfoString) {
      toast.error("Something went wrong. Try Signing Up Again!");
      return;
    }

    const userInfo = JSON.parse(userInfoString);
    const emailid = userInfo?.emailid;

    if (!emailid) {
      toast.error("Something went wrong. Try Signing Up Again!");
      return;
    }

    const response = await getSingleUserDetails(emailid);
    if (
      response?.status === true &&
      response?.returnMessage === "Record fetched successfully."
    ) {
      const data = response.data[0];

      setUserData({
        firstName: data.firstName || "Enter your details here",
        lastName: data.lastName || "Enter your details here",
        emailid: data.emailid || "Enter your details here",
        userRole: data.userRole || "",
        profilePic: data.profileImage ? `${url}${data.profileImage}` : null,
      });

      setForm((prev) => ({
        ...prev,
        gender: data.gender || "",
        dob: data.dateofBirth || "",
        mobile: data.mobileNo || "",
        phone: data.phoneno || "",
        fax: data.faxno || "",
        about: data.about || "",
        currentAddress: data.currentAddress || "",
        ParmanentAddress: data.parmanentAddress || "",
        city: data.city || "",
        district: data.district || "",
        state: data.state || "",
        country: data.country || "India",
        pincode: data.pinCode || "",
      }));

      if (data.profileImage) {
        setImagePreview(`${url}${data.profileImage}`);
      }
    } else {
      toast.error(response.returnMessage || "Failed to fetch user details.");
    }
  };

  // Keep permanentAddress in sync if checkbox is checked
  useEffect(() => {
    if (form.sameAddress) {
      setForm((prev) => ({
        ...prev,
        ParmanentAddress: prev.currentAddress,
      }));
    }
  }, [form.sameAddress, form.currentAddress]);

  // Universal input handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Checkbox logic
    if (type === "checkbox") {
      setForm((prev) => ({
        ...prev,
        [name]: checked,
        ParmanentAddress: checked ? prev.currentAddress : "",
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // If user is typing state, update suggestions
    if (name === "state") {
      const filtered = indianStates.filter((s) =>
        s.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredStates(filtered);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setForm((prev) => ({
        ...prev,
        profilePic: file,
      }));
    }
  };

  const UpdateUserDetails = async (e) => {
    e.preventDefault(); // Prevent page reload

    const {
      gender,
      mobile,
      dob,
      phone,
      fax,
      about,
      currentAddress,
      ParmanentAddress,
      city,
      district,
      state,
      pincode,
      profilePic,
    } = form;

    // Validate required fields
    if (
      !gender ||
      !mobile ||
      !dob ||
      !currentAddress ||
      !ParmanentAddress ||
      !city ||
      !district ||
      !state ||
      !pincode ||
      !profilePic
    ) {
      alert("Please fill all required fields.");
      return;
    }
    const userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    console.log(userInfo);
    const userId = userInfo?.userId;

    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("Gender", gender);
    formData.append("MobileNo", mobile);
    formData.append("Dob", dob);
    formData.append("Phoneno", phone);
    formData.append("Faxno", fax);
    formData.append("About", about);
    formData.append("CurrentAddress", currentAddress);
    formData.append("ParmanentAddress", ParmanentAddress);
    formData.append("City", city);
    formData.append("District", district);
    formData.append("State", state);
    formData.append("PinCode", pincode);
    formData.append("Image", profilePic);

    try {
      const response = await updateUserProfile(formData);

      if (response.status) {
        sessionStorage.setItem("userInfo", JSON.stringify(response.data[0]));
        toast.success("Profile updated successfully!");
        setTimeout(() => {
          route.push("/");
        }, 2000);
      } else {
        alert(response.returnMessage || "Profile update failed.");
      }
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("An error occurred while updating the profile.");
    }
  };

  return (
    <>
      <>
        <Navbar />
        <Toaster />
        <div className="max-w-4xl mx-auto mt-10 p-8 bg-gradient-to-br from-amber-50 to-white rounded-2xl shadow-lg">
          {/* Heading */}
          <div className="flex justify-center mb-6">
            <h2 className="text-amber-700 font-semibold text-3xl">
              Update Profile
            </h2>
          </div>

          {/* Profile Pic Upload at Top Center */}
          <div className="flex flex-col items-center space-y-4 mb-8">
            <label
              htmlFor="profilePic"
              className="cursor-pointer relative w-32 h-32 rounded-full border-2 border-dashed border-amber-500 flex items-center justify-center overflow-hidden shadow-md bg-white"
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Profile Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-12 h-12 text-gray-400" />
              )}
              <input
                id="profilePic"
                type="file"
                name="profilePic"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
            <p className="text-sm text-gray-500">
              Click the circle to upload your profile picture
            </p>
          </div>

          {/* Form Section */}
          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            onSubmit={UpdateUserDetails}
            encType="multipart/form-data"
          >
            {/* Basic Fields */}
            <input
              name="firstName"
              placeholder="Enter your details here"
              value={userData.firstName || "Enter your details here"}
              readOnly
              className="outline-none border border-gray-200 rounded px-4 py-2 bg-gray-50"
            />

            <input
              name="lastName"
              placeholder="Enter your details here"
              value={userData.lastName || "Enter your details here"}
              readOnly
              className="outline-none border border-gray-200 rounded px-4 py-2 bg-gray-50"
            />

            <input
              type="email"
              name="email"
              placeholder="Enter your details here"
              value={userData.emailid || "Enter your details here"}
              readOnly
              className="outline-none border border-gray-200 rounded px-4 py-2 bg-gray-50"
            />

            {/* Gender */}
            <select
              name="gender"
              className="border border-gray-300 rounded px-4 py-2 w-full focus:border-amber-700 outline-none"
              onChange={handleChange}
              value={form.gender}
              required
            >
              <option value="">Select Gender</option>
              {genders.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>

            {/* Date of Birth */}
            <DatePicker
              name="dob"
              value={form.dob} // same value
              onChange={handleChange} // same handler; receives target.name & target.value (YYYY-MM-DD)
              required
            />

            <input
              name="mobile"
              placeholder="Mobile No."
              className="border border-gray-300 rounded px-4 py-2 w-full focus:border-amber-700 outline-none"
              onChange={handleChange}
              value={form.mobile}
              maxLength={10}
              required
            />
            <input
              name="phone"
              placeholder="Phone No."
              className="border border-gray-300 rounded px-4 py-2 w-full focus:border-amber-700 outline-none"
              onChange={handleChange}
              value={form.phone}
              maxLength={12}
            />
            <input
              name="fax"
              placeholder="Fax No."
              className="border border-gray-300 rounded px-4 py-2 w-full focus:border-amber-700 outline-none"
              onChange={handleChange}
              value={form.fax}
            />

            <textarea
              name="about"
              placeholder="Tell Us About Yourself"
              className="border border-gray-300 rounded px-4 py-2 w-full col-span-2 focus:border-amber-700 outline-none"
              onChange={handleChange}
              value={form.about}
              maxLength={500}
            />

            <input
              name="currentAddress"
              placeholder="Current Address"
              className="border border-gray-300 rounded px-4 py-2 w-full col-span-2 focus:border-amber-700 outline-none"
              required
              onChange={handleChange}
              value={form.currentAddress}
            />

            {/* Checkbox */}
            <div className="flex items-center col-span-2 space-x-2">
              <input
                type="checkbox"
                name="sameAddress"
                checked={form.sameAddress}
                onChange={handleChange}
              />
              <label htmlFor="sameAddress" className="text-sm text-gray-700">
                Same as current address
              </label>
            </div>

            <input
              name="ParmanentAddress"
              placeholder="Permanent Address"
              className="border border-gray-300 rounded px-4 py-2 w-full col-span-2 focus:border-amber-700 outline-none"
              value={form.ParmanentAddress}
              onChange={handleChange}
              required
            />
            <input
              name="city"
              placeholder="City"
              className="border border-gray-300 rounded px-4 py-2 w-full focus:border-amber-700 outline-none"
              onChange={handleChange}
              value={form.city}
              required
            />
            <input
              name="district"
              placeholder="District"
              className="border border-gray-300 rounded px-4 py-2 w-full focus:border-amber-700 outline-none"
              onChange={handleChange}
              value={form.district}
              required
            />

            <input
              name="country"
              className="border border-gray-300 rounded px-4 py-2 w-full bg-gray-50"
              value="India"
              readOnly
            />

            <select
              name="state"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:border-amber-700 outline-none"
              value={form.state}
              onChange={handleChange}
              required
            >
              <option value="">Select State</option>
              {filteredStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>

            <input
              name="pincode"
              placeholder="Pin Code"
              className="border border-gray-300 rounded px-4 py-2 w-full focus:border-amber-700 outline-none"
              onChange={handleChange}
              value={form.pincode}
              required
            />

            {/* Submit */}
            <button
              type="submit"
              className="col-span-2 mt-6 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 shadow-md transition cursor-pointer"
            >
              Update Profile
            </button>
          </form>
        </div>
      </>
    </>
  );
};

export default Profile;
