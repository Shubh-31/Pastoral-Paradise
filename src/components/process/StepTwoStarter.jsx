import React from "react";

const StepTwoStarter = () => {
  return (
    <div className="flex items-center h-full mx-10 mt-10 md:mx-20 overflow-auto no-scrollbar">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="flex flex-col gap-4 text-pastoral-light-black">
          <div className="text-2xl">Step 2</div>
          <h1 className="text-4xl">
            <strong>Make your place standout</strong>
          </h1>
         
        </div>
        <div>
          <video src="/home/home2.mp4" autoPlay loop></video>
        </div>
      </div>
    </div>
  );
};

export default StepTwoStarter;
