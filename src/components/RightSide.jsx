import RadarChart from "./RadarChart";
import SalesList from "./SalesList";

function RightSide() {
  const stations = [
    { id: 1, name: "Station 1", sales: 62721 },
    { id: 2, name: "Station 2", sales: 62721 },
    { id: 3, name: "Station 3", sales: 62721 },
    { id: 4, name: "Station 4", sales: 62721 },
    { id: 5, name: "Station 5", sales: 62721 },
    { id: 6, name: "Station 6", sales: 62721 },
    { id: 7, name: "Station 7", sales: 62721 },
  ];
  return (
    <div className="row-start-1 col-start-5 pl-[20px] row-span-6 flex flex-col justify-between items-center">
      <div className="flex flex-col justify-start gap-[30px] items-center w-full">
        <h1 className="text-[22px]">hourly database</h1>
        <div className="flex items-center justify-center w-[270px] h-[270px]">
          <RadarChart />
        </div>
      </div>
      <div className="flex flex-col justify-center items-center justify-between items-center w-full gap-[20px]">
        <h1 className="font-bold text-[22px]">Sales by Station</h1>
        <SalesList stations={stations} />
        {/* <div className="flex flex-col gap-[20px] items-center justify-center">
          <div>gas station list</div>
          <div>gas station list</div>
        </div> */}
      </div>
    </div>
  );
}

export default RightSide;
