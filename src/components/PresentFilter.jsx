import { memo } from "react";

// Memoized child prevents unnecessary tab re-renders
const FilterContent = memo(({ isActive, onClick, tagName, icon }) => {
  const activeClasses = isActive ? "text-white" : "text-[#3D5161]";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex justify-center items-center z-10 cursor-pointer uppercase font-bold text-[14px] transition-all duration-500 ease-in-out w-[95px] ${activeClasses}`}
    >
      <i
        className={`${icon} text-[22px] transition-all duration-500 ease-in-out ${activeClasses}`}
      ></i>
      <span>{tagName}</span>
    </button>
  );
});

FilterContent.displayName = "FilterContent";

function PresentFilter({ content = [], currentValue, onChange }) {
  const totalItems = content.length;

  if (totalItems === 0) return null;

  const activeIndex = Math.max(
    0,
    content.findIndex((item) => item.val === currentValue),
  );

  const indicatorWidth = 100 / totalItems;
  const indicatorLeft = activeIndex * indicatorWidth;

  return (
    <div className="flex justify-end w-full h-[45px] my-5">
      <div
        className="flex items-center rounded-[24px] p-1 relative overflow-hidden bg-white w-[310px] h-[45px]"
        // style={{ width: `${totalItems * 150}px` }}
      >
        <div className="flex justify-around items-center w-full h-full relative">
          {content.map((item) => (
            <FilterContent
              key={item.val}
              isActive={currentValue === item.val}
              onClick={() => {
                if (onChange) onChange(item.val);
              }}
              tagName={item.val}
              icon={item.icon}
            />
          ))}

          {/* Sliding indicator background */}
          <span
            className="absolute top-0 bottom-0 bg-[#FF7F5C] rounded-[20px] transition-all duration-500 ease-in-out z-0"
            style={{
              width: `${indicatorWidth}%`,
              left: `${indicatorLeft}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default PresentFilter;
