import DataCell from "./DataCell";
import PresentFilter from "./PresentFilter";
import ListCont from "./ListCont";
import RightSide from "./RightSide";
import ColumnGraph from "./ColumnGraph";
import { useMemo, useState } from "react";

function Content({ items }) {
  const [activeView, setActiveView] = useState("list");

  // Memoize the filter array so it isn't re-created on every render
  const filterOptions = useMemo(
    () => [
      { val: "graph", icon: "fa-light fa-chart-simple" },
      { val: "list", icon: "fa-solid fa-bars" },
    ],
    [],
  );

  return (
    // <div className="grid grid-cols-[repeat(4,270px)_1fr] grid-rows-[165px_1fr_1fr] col-start-2 col-end-6 row-start-2 row-span-5 bg-[#F9F5F3] p-[50px] min-h-screen">
    // <div
    //   className=" grid grid-cols-5 grid-rows-3 col-start-2 col-end-6 row-start-2 row-span-5 bg-[#F9F5F3] p-[50px]"
    //   style={{
    //     gridTemplateColumns: "repeat(4,270px) 1fr",
    //     gridTemplateRows: "165px repeat(2, 1fr)",
    //   }}
    // >
    <div
      className=" grid grid-cols-5 grid-rows-3 col-start-2 col-end-6 row-start-2 row-span-5 bg-[#F9F5F3] p-[40px]"
      style={{
        gridTemplateColumns: "repeat(4,270px) 1fr",
        gridTemplateRows: "165px repeat(2, 1fr)",
      }}
    >
      <div className="col-start-1 col-span-4 row-start-1 row-span-1 flex justify-between gap-[45px]">
        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />
      </div>

      <div className="flex flex-col col-start-1 col-span-4 row-start-2 row-span-3">
        <div className="flex w-full justify-end">
          <div className="w-[310px]">
            <PresentFilter
              content={filterOptions}
              currentValue={activeView}
              onChange={setActiveView}
            />
          </div>
        </div>

        {/* Render view based on state */}
        {activeView === "list" ? <ListCont items={items} /> : <ColumnGraph />}
      </div>

      <RightSide />
    </div>
  );
}

export default Content;
