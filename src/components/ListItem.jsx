import React, { useState, useRef, useEffect } from "react";

// Custom Checkbox component to match the styling
const CustomCheckbox = ({ checked, onChange, label }) => (
  <label className="flex items-center space-x-3 cursor-pointer group">
    <div className="relative flex items-center justify-center">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <div
        className={`w-4 h-4 rounded-[4px] border-2 transition-colors
        ${
          checked
            ? "bg-[#FF7A59] border-[#FF7A59]"
            : "border-[#FF7A59] bg-white group-hover:bg-orange-50"
        }`}
      ></div>
    </div>
    <span className="text-xs text-[#334155] font-medium select-none">
      {label}
    </span>
  </label>
);

// Main ListItem Component
const ListItem = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Handle clicking outside to close the dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAction = (action) => {
    console.log(`Action triggered: ${action}`);
    // Here you would typically trigger a modal, navigation, or API call
    setIsDropdownOpen(false);
  };

  return (
    <div className="bg-white p-[15px] pb-[0px] rounded-[20px]">
      <div className="flex items-end justify-between gap-[10px] border-b-[1px] border-[#f4dbd4] pb-[10px] pl-[10px] pr-3 relative ">
        <div className="flex items-end gap-[10px]">
          <span className="h-[12px] w-[12px] rounded-full bg-[#ff7f5c]"></span>
          <img
            className="w-[55px]"
            src="/gas-station-svgrepo-com (2).svg"
            alt=""
          />
          <h1 className="font-[Montserrat] relative bottom-[-7px] text-[30px] font-bold ml-[8px]">
            dummy station
          </h1>
        </div>
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="p-2 text-[#334155] hover:bg-gray-50 rounded-full transition-colors focus:outline-none"
            aria-label="More options"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="5" cy="12" r="2" fill="currentColor" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
              <circle cx="19" cy="12" r="2" fill="currentColor" />
            </svg>
          </button>

          {/* Action Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-10 w-48 bg-white rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-gray-100 z-10 py-2">
              <button
                onClick={() => handleAction("edit")}
                className="w-full text-left px-4 py-2 text-sm text-[#334155] hover:bg-gray-50 hover:text-[#FF7A59] transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
                Edit Station
              </button>
              <button
                onClick={() => handleAction("details")}
                className="w-full text-left px-4 py-2 text-sm text-[#334155] hover:bg-gray-50 hover:text-[#FF7A59] transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                View Details
              </button>
              <div className="h-px bg-gray-100 my-1 w-full"></div>
              <button
                onClick={() => handleAction("delete")}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Delete Station
              </button>
            </div>
          )}
        </div>
        {/* <div className="cursor-pointer right-[40px] h-[30px] w-[30px]">
          <i
            onClick={toggle}
            className="fa-solid fa-ellipsis text-[22px] relative"
          >
            {open && (
              <div className="flex flex-col justify-center gap-4 p-4 px-5 border-[1px] border-[#f4dbd4] absolute right-[100%] text-[15px] bg-white   rounded-[5px]">
                <span
                  onClick={() => {
                    console.log("edit");
                  }}
                  className=""
                >
                  edit
                </span>
                <span
                  onClick={() => {
                    console.log("delete");
                  }}
                >
                  delete
                </span>
              </div>
            )}
          </i>
        </div> */}
      </div>
      <div className="grid grid-cols-[200px_280px_1fr] grid-rows-[30px_30px] gap-x-[50px] gap-y-[10px] px-[35px] py-[25px] text-[12px]">
        <div className="flex justify-between items-start">
          <h3 className="font-bold">Total Sales</h3>
          <span className="w-[80px] text-start">
            {62721}
            <span className="ml-[5px]">
              m<sup>3</sup>
            </span>
          </span>
        </div>
        <div className="flex justify-between items-start">
          <h3 className="font-bold">Compresion State</h3>
          <span className="w-[80px] text-start">{"Compresion"}</span>
        </div>
        <div className="flex justify-between items-start">
          <h3 className="font-bold">Max Transaction / hour</h3>
          <span className="w-[150px] text-start">{20}</span>
        </div>
        <div className="flex justify-between items-start">
          <h3 className="font-bold">Total Value</h3>
          <span className="w-[80px] text-start">{550} EGP</span>
        </div>
        <div className="flex justify-between items-start">
          <h3 className="font-bold">Total Transaction Count</h3>
          <span className="w-[80px] text-start">{5161}</span>
        </div>
        <div className="flex justify-between items-start">
          <h3 className="font-bold">Max Transaction Date-Time</h3>
          <span className="w-[150px] text-start">{`${"2025-06-12"} | ${"12:00"} ${"AM"}`}</span>
        </div>
      </div>
    </div>
  );
};

export default ListItem;
