import React, { useState, useRef, useEffect } from "react";

// --- Custom Smooth Date Picker Component ---
function SmoothDatePicker({
  value,
  onChange,
  prefix,
  placeholder,
  alignRight = false,
}) {
  const [isOpen, setIsOpen] = useState(false);

  // Initialize view date to the selected value or today's date
  const [viewDate, setViewDate] = useState(
    value ? new Date(value) : new Date(),
  );
  const wrapperRef = useRef(null);

  // Close the dropdown when clicking outside of it
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Calendar logic: Get days in current view month
  const daysInMonth = new Date(
    viewDate.getFullYear(),
    viewDate.getMonth() + 1,
    0,
  ).getDate();
  const firstDayOfMonth = new Date(
    viewDate.getFullYear(),
    viewDate.getMonth(),
    1,
  ).getDay();

  // Create array of days to render (including empty slots for alignment)
  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(viewDate.getFullYear(), viewDate.getMonth(), i));
  }

  // Handle day selection
  const handleSelect = (day) => {
    if (!day) return;
    // Format to YYYY-MM-DD
    const formattedDate = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
    onChange(formattedDate);
    setIsOpen(false);
  };

  // Navigate between months
  const changeMonth = (offset) => {
    setViewDate(
      new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1),
    );
  };

  // Format display text neatly (e.g., "12 Oct 2023")
  const displayValue = value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : placeholder;

  return (
    <div className="relative" ref={wrapperRef}>
      {/* Trigger element (Responsive width) */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full sm:w-[190px] border-b border-[#3D5161] pb-2 cursor-pointer flex justify-between items-end group"
      >
        <div className="text-[14px] outline-none">
          <span className="font-bold text-[#3D5161]">{prefix}</span>
          <span
            className={`ml-1 ${value ? "text-[#3D5161]" : "text-[#6B7A8A]"}`}
          >
            {displayValue}
          </span>
        </div>

        {/* Calendar with Clock Badge Icon (SVG) */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#3D5161] mb-[1px]"
        >
          <path
            d="M19 4H5C3.89543 4 3 4.89543 3 6V20C3 21.1046 3.89543 22 5 22H11.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 2V6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 2V6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 10H21"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Clock Badge */}
          <circle
            cx="18"
            cy="18"
            r="5"
            fill="white"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M18 15.5V18L19.5 19.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Smooth Calendar Dropdown - Added alignRight and visible/invisible handling */}
      <div
        className={`absolute top-[120%] ${alignRight ? "right-0 origin-top-right" : "left-0 origin-top-left"} bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 w-[280px] p-4 z-50 transition-all duration-300
          ${isOpen ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 pointer-events-none invisible"}
        `}
      >
        {/* Calendar Header */}
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => changeMonth(-1)}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-[#3D5161] transition-colors"
          >
            <i className="fa-solid fa-chevron-left text-xs"></i>
          </button>
          <div className="font-bold text-[#3D5161] text-sm select-none">
            {viewDate.toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          </div>
          <button
            onClick={() => changeMonth(1)}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-[#3D5161] transition-colors"
          >
            <i className="fa-solid fa-chevron-right text-xs"></i>
          </button>
        </div>

        {/* Days of Week */}
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-gray-400 mb-2 select-none">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, i) => {
            const isSelected =
              day &&
              value ===
                `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;

            return (
              <div
                key={i}
                onClick={() => handleSelect(day)}
                className={`h-8 w-8 mx-auto flex items-center justify-center rounded-full text-sm transition-all duration-200 select-none
                  ${!day ? "cursor-default" : "cursor-pointer"}
                  ${isSelected ? "bg-[#ff7f5c] text-white shadow-md shadow-[#ff7f5c]/30" : day ? "hover:bg-[#ff7f5c]/10 text-[#3D5161]" : ""}
                `}
              >
                {day ? day.getDate() : ""}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// --- Main Component ---
function DateStartEnd() {
  const [startDate, setStartDate] = useState({ from: "", to: "" });

  let setStartDateFrom = (date) => {
    setStartDate((oldDate) => ({ ...oldDate, from: date }));
  };

  let setStartDateTo = (date) => {
    setStartDate((oldDate) => ({ ...oldDate, to: date }));
  };

  return (
    <div className="flex  flex-wrap items-center gap-6 md:gap-[60px] w-[500px]">
      {/* From Date */}
      <div className="flex items-center gap-[12px] flex-1 min-w-[200px]">
        {/* Orange Triangle */}
        <span className="shrink-0 w-0 h-0 border-t-[6px] border-t-transparent border-l-[8px] border-l-[#ff7f5c] border-b-[6px] border-b-transparent"></span>

        <SmoothDatePicker
          value={startDate.from}
          onChange={setStartDateFrom}
          prefix="Start"
          placeholder="date - time"
          alignRight={false}
        />
      </div>

      {/* To Date */}
      <div className="flex items-center gap-[12px] flex-1 min-w-[200px]">
        {/* Orange Square */}
        <span className="shrink-0 w-[12px] h-[12px] bg-[#ff7f5c]"></span>

        <SmoothDatePicker
          value={startDate.to}
          onChange={setStartDateTo}
          prefix="End"
          placeholder="date - time"
          alignRight={true} // Aligns dropdown to the right to prevent X-overflow
        />
      </div>
    </div>
  );
}

export default DateStartEnd;
