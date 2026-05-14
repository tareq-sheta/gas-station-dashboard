import PresentFilter from "./PresentFilter";
function DateFilter() {
  return (
    <div className="flex h-full items-center justify-center">
      <PresentFilter
        content={[
          { val: "Today", icon: "" },
          { val: "Yesterday", icon: "" },
          { val: "LastWeek", icon: "" },
        ]}
        position="center"
        // width="full"
      />
    </div>
  );
}

export default DateFilter;
