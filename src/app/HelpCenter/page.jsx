import Navbar from '@/components/navbar/Navbar';
import WhatsAppButton from '@/components/WhatsappButton';
import React from 'react'

const Page = () => {

    const locations = [
      {
        type: "Email",
        text: "info@bos.center",
        icon: "/assets/Email.png",
        bgColor: "bg-pink-100",
        hoverBgColor: "bg-pink-200",
      },
      {
        type: "Phone",
        text: "+91 81818 98904",
        icon: "/assets/Phone.png",
        bgColor: "bg-pink-200",
        hoverBgColor: "bg-pink-300",
      },
      {
        type: "Address",
        text: "Plot No.118 First Floor, Kakrola Housing Complex, Beside Indian Bank Nearest Metro Station Dwarka Mor, New Delhi,110078",
        icon: "/assets/Address.png",
        bgColor: "bg-blue-100",
        hoverBgColor: "bg-blue-200",
      },
    ];



  return (
    <>
    <Navbar/>
    <section className="bg-gray-50 py-16 px-8 md:py-24 md:px-16">
      <div className="max-w-6xl mx-auto text-center">
        {/* <div className="tag">Contact Page</div> */}
        <h2 className="mt-5 text-amber-600 text-6xl">
          Get in touch with us for more information
        </h2>
        <p className="mt-8 text-2xl text-amber-700">
          If you need help or have a question, we are here for you
        </p>

       
        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {locations.map((location, index) => (
            <div
              key={index}
              className={`rounded-lg shadow-md p-6 ${location.bgColor} flex flex-col items-center text-center hover:${location.hoverBgColor}`}
            >
              <h3 className="text-xl font-bold text-gray-900">
                {location.type}
              </h3>
              <p className="text-gray-700 mt-2">{location.text}</p>
              {/* <button className="mt-4 bg-white text-gray-800 border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-200">
                  View Location
                </button> */}
            </div>
          ))}
        </div>
      </div>
    </section>
    <WhatsAppButton/>
    </>
  );
}

export default Page