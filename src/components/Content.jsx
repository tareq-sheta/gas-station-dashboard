import DataCell from "./DataCell";
import PresentFilter from "./PresentFilter";
import ListCont from "./ListCont";
import RightSide from "./RightSide";

function Content({ items }) {
  return (
    <div
      className=" grid grid-cols-5 grid-rows-3 col-start-2 col-end-6 row-start-2 row-span-5 bg-[#F9F5F3] p-[50px]"
      style={{
        gridTemplateColumns: "repeat(4,270px) 1fr",
        gridTemplateRows: "165px repeat(2, 1fr)",
      }}
    >
      <div className="col-start-1 col-span-4 row-start-1 row-span-1 flex justify-between gap-[45px] ">
        {/* pt-[80px] pl-[80px]  */}
        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />
      </div>
      <div className="flex flex-col col-start-1 col-span-4 row-start-2 row-span-3">
        <PresentFilter
          content={[
            { val: "graph", icon: "fa-light fa-chart-simple" },
            { val: "list", icon: "fa-solid fa-bars" },
          ]}
        />
        <ListCont items={items} />
      </div>
      <RightSide />
    </div>
  );
}

export default Content;
