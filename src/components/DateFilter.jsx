import { useMemo, useState } from "react";
import PresentFilter from "./PresentFilter";
function DateFilter() {
  const [activeView, setActiveView] = useState("list");
  const filterOptions = useMemo(
    () => [
      { val: "Today", icon: "fa-light fa-chart-simple" },
      { val: "Yesterday", icon: "fa-light fa-calendar" },
      { val: "LastWeek", icon: "fa-light fa-calendar-week" },
    ],
    [],
  );
  return (
    <div className="flex h-full items-center justify-center w-[480px]">
      <PresentFilter
        content={filterOptions}
        currentValue={activeView}
        onChange={setActiveView}
        width={470}
      />
    </div>
  );
}

export default DateFilter;
