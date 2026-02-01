import { useAppStore } from "@/store/store";
import React, { useEffect } from "react";
import FormInput from "../common/FormInput";

const PlaceDetails = ({ setIsValid }) => {
  const {
    address1,
    address2,
    address3,
    landMark,
    city,
    state,
    country,
    pinCode,
    setAddress1,
    setAddress2,
    setAddress3,
    setLandmark,
    setCity,
    setState,
    setCountry,
    setPincode,
  } = useAppStore();

  const validate = () => {
    const valid =
      address1?.trim() !== "" &&
      country?.trim() !== "" &&
      city?.trim() !== "" &&
      state?.trim() !== "" &&
      pinCode?.trim() !== "";
    setIsValid(valid);
  };

  useEffect(() => {
    validate();
  }, [address1, country, city, state, pinCode]);  

  return (
    <div className="flex justify-center items-center h-full flex-col gap-2 w-full overflow-auto no-scrollbar">
      <div className="flex flex-col gap-3 text-center">
        <h2 className="font-semibold text-4xl">Confirm your address</h2>
        <p>
          Make sure the details that you provide are Spot-On as they are very
          essential.
        </p>
      </div>
      <div className="flex flex-col w-full items-center gap-3 h-full overflow-auto no-scrollbar pb-20 pt-5">
        <div className="flex flex-col gap-2 px-5 md:px-0 w-full md:w-[50%] lg:w-[30%]">
          <FormInput
            name="address1"
            placeholder="House, flat, bldg, etc."
            setValue={setAddress1}
            type="text"
            value={address1}
          />
        </div>
        <div className="flex flex-col gap-2 px-5 md:px-0 w-full md:w-[50%] lg:w-[30%]">
          <FormInput
            name="address2"
            placeholder="Street Address"
            setValue={setAddress2}
            type="text"
            value={address2}
          />
          <FormInput
            name="address3"
            placeholder="Area/village"
            setValue={setAddress3}
            type="text"
            value={address3}
          />
        </div>
        <div className="flex flex-col gap-2 px-5 md:px-0 w-full md:w-[50%] lg:w-[30%]">
          <FormInput
            name="landmark"
            placeholder="Nearby landmark"
            setValue={setLandmark}
            type="text"
            value={landMark}
          />
          <FormInput
            name="city"
            placeholder="City / town"
            setValue={setCity}
            type="text"
            value={city}
          />
          <FormInput
            name="state"
            placeholder="State"
            setValue={setState}
            type="text"
            value={state}
          />
        </div>
        <div className="flex flex-col gap-2 px-5 md:px-0 w-full md:w-[50%] lg:w-[30%]">
          <FormInput
            name="pinCode"
            placeholder="PIN code"
            setValue={setPincode}
            type="text"
            value={pinCode}
          />
          <FormInput
            name="country"
            placeholder="Country"
            setValue={setCountry}
            type="text"
            value={country}
          />
        </div>
      </div>
    </div>
  );
};

export default PlaceDetails;
