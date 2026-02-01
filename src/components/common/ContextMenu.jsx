"use client";
import React, { useEffect, useRef } from "react";

const ContextMenu = ({ options, coordinates, contextMenu, setContextMenu }) => {
  const contextMenuRef = useRef(null);

  const handleClientClick = (e, callBack) => {
    e.stopPropagation();
    callBack();
    setContextMenu(false); // optional: auto-close after click
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        contextMenuRef.current &&
        !contextMenuRef.current.contains(e.target)
      ) {
        setContextMenu(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [setContextMenu]);

  if (!contextMenu) return null;

  return (
    <div
      ref={contextMenuRef}
      style={{
        top: coordinates?.y || 55,
        left: coordinates?.x
          ? Math.min(coordinates.x, window.innerWidth - 240) 
          : window.innerWidth - 240,
      }}
      className="fixed z-[100] w-56 bg-white rounded-lg shadow-lg border border-gray-200"
    >
      <ul className="w-full py-2">
        {options.map(({ name, callBack, imgSrc }) => (
          <li
            key={name}
            onClick={(e) => handleClientClick(e, callBack)}
            className="flex items-center gap-1 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer transition-all font-semibold"
          >
            {/* {imgSrc && (
              <img src={imgSrc} alt={name} className="w-10 h-10 object-contain" />
            )} */}
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  
};

export default ContextMenu;
