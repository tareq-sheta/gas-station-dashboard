import { useState } from "react";

function DateStartEnd() {
  const [startDate, setStartDate] = useState({ from: "", to: "" });
  let setStartDateFrom = (date) => {
    setStartDate((oldDate) => ({ ...oldDate, from: date }));
  };
  let setStartDateTo = (date) => {
    setStartDate((oldDate) => ({ ...oldDate, to: date }));
  };
  console.log(startDate);
  return (
    <div className="flex gap-[20px]">
      <span className="flex items-center gap-[10px]">
        <span className="block border-t-[9px] border-b-[9px] border-l-[11px] border-t-transparent border-b-transparent border-l-[#ff7f5c]"></span>
        <input
          type="date"
          className="w-[150px] border-b-[1px] border-[#3D5161] outline-none"
          onChange={(e) => setStartDateFrom(e.target.value)}
        />
        {/* <input
          type="date"
          className="w-[150px] border-b-[1px] border-[#3D5161] outline-none"
          onChange={(e) => setStartDateFrom(e.target.value)}
        /> */}
      </span>
      <span className="flex items-center gap-[10px]">
        <span className="block h-[15px] w-[15px] bg-[#ff7f5c]"></span>

        <input
          type="date"
          className="w-[150px] border-b-[1px] border-[#3D5161] outline-none"
          onChange={(e) => setStartDateTo(e.target.value)}
          //   placeholderText="To"
        />
      </span>
    </div>
  );
}

export default DateStartEnd;
