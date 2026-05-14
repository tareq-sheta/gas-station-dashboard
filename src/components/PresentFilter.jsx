import { useState } from "react";

function FilterContent({ setLeft, left, tagName, icon, val }) {
  return (
    <span
      onClick={setLeft}
      className={`flex items-stretch gap-[10px] cursor-pointer uppercase font-bold text-[14px] transition-all duration-900 ${
        left === val ? "text-white" : "text-[#3D5161]"
      }`}
    >
      <i
        className={`${icon} text-[22px] transition-all duration-900 ${
          left === val ? "text-white" : "text-[#3D5161]"
        }`}
      ></i>
      {tagName}
    </span>
  );
}

function PresentFilter({
  content = [
    { val: "default1", icon: "fa-light fa-chart-simple" },
    { val: "default2", icon: "fa-solid fa-bars" },
  ],
}) {
  // const searchParams = new URLSearchParams(window.location.search);
  // const filter = searchParams.get("filter");
  // console.log(filter);
  // filter.set("filter", "list");
  // filter.set("date", "12 hours");
  // console.log(filter);
  let contentNum = content.length;
  const [left, setLeft] = useState(0);
  return (
    <div
      className={`flex gap-[10px] justify-end w-full h-[35px] rounded-[20px]  my-[20px]`}
    >
      <div
        className={`flex justify-around items-center bg-${
          contentNum < 2 ? "white" : "[#F9F5F3]"
        } rounded-[20px]`}
      >
        <div
          className={`flex justify-around items-center gap-[10px] present-filter  min-h-[35px] bg-transparent`}
          style={{ width: `${contentNum * 150}px` }}
        >
          {content.map((item, index) => (
            <FilterContent
              key={item.val}
              setLeft={() => setLeft((index * 100) / contentNum)}
              left={left}
              tagName={item.val}
              icon={item.icon}
              val={(index * 100) / contentNum}
            />
          ))}

          <span
            id="indicator"
            style={{
              left: `${left === 0 ? "2px" : left + "%"}`,
              width: `${Math.floor(100 / contentNum)}%`,
            }}
          ></span>
        </div>
      </div>
    </div>
  );
}

export default PresentFilter;
//             <i
//               className={`fa-light fa-chart-simple text-[22px] transition-all duration-900 ${
//                 left === 0 ? "text-white" : "text-[#FF7F5C]"
//               }`}
//             ></i>
//             {content[0]}
//           </span>
//           <span
//             onClick={() => setLeft(50)}
//             className={`flex items-center gap-[10px] cursor-pointer uppercase font-bold text-[14px]  transition-all duration-900 ${
//               left === 50 ? "text-white" : "text-[#FF7F5C]"
//             }`}
//           >
//             <i
//               className={`fa-solid fa-bars text-[22px] transition-all duration-900 ${
//                 left === 50 ? "text-white" : "text-[#FF7F5C]"
//               }`}
//             ></i>
//             {content[1]}
//           </span>
//           <span id="indicator" style={{ left: `${left}%` }}></span>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default PresentFilter;
