"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const SuccessModal = ({ isOpen, onClose }) => {
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      // Prevent revisiting this page on reload
      localStorage.setItem("bookingCompleted", "true");
    }
  }, [isOpen]);

  const handleOk = () => {
    onClose();
    router.push("/");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Blurred background */}
      <div className="absolute inset-0 bg-[#ffffffcd] bg-opacity-80 backdrop-blur-sm"></div>

      {/* Modal */}
      <div className="relative z-10 bg-white rounded-xl shadow-xl p-6 w-[90%] max-w-md border border-green-500">
        <h2 className="text-xl font-semibold mb-4 text-green-700">
          Booking Request Sent
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          We’ve shared your booking request with the property owner. You’ll
          receive a confirmation once the host reviews and accepts it. A copy of
          your request has also been sent to your email.
        </p>
        <p className="mt-3 text-sm text-gray-600 italic">
          Sit back and relax — most requests are confirmed within a short time!
        </p>
        <button
          onClick={handleOk}
          className="mt-6 w-1/2 bg-none border-none text-green-700 py-2 rounded-md font-medium cursor-pointer hover:bg-green-100 transition"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
