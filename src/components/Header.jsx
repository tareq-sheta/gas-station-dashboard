import DateFilter from "./DateFilter";
import DateStartEnd from "./DateStartEnd";
import PresentFilter from "./PresentFilter";

function Header() {
  return (
    <div className="col-span-4 absolute ml-[80px] w-[calc(100%-80px)] h-[125px] bg-white flex justify-around items-center header">
      <div className="flex gap-[50px] items-center">
        <div className="flex items-center gap-[12px] relative">
          <span className="h-[12px] w-[12px] rounded-full bg-[#ff7f5c] mt-[15px]"></span>
          <img
            className="w-[32px] mr-[6px]"
            src="/gas-station-svgrepo-com.svg"
            alt=""
          />
          <h1 className="font-[Roboto] relative text-[32px]">{`${2}/${3}`}</h1>
          <p className="font-[Roboto] text-[13px] leading-[120%]">
            Monitored
            <br /> Stations
          </p>
        </div>
        <div className="flex items-center gap-[12px] relative ">
          <span className="h-[12px] w-[12px] rounded-full bg-[#ff7f5c] mt-[15px]"></span>
          <img
            className="w-[32px] mr-[6px]"
            src="/gas-station-svgrepo-com.svg"
            alt=""
          />
          <h1 className="font-[Roboto] relative text-[32px]">{`${20}s`}</h1>
          <p className="font-[Roboto] text-[13px] leading-[120%]">
            Last
            <br /> Update
          </p>
        </div>
      </div>
      <DateFilter />
      <DateStartEnd />
    </div>
  );
}

export default Header;
