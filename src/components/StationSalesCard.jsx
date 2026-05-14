function StationSalesCard({ station }) {
  return (
    <li
      key={station.id}
      className="flex flex-col items-center gap-[15px] w-full"
    >
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-[10px] font-[16px] font-bold">
          <img className="w-[32px]" src="/gas-station-svgrepo-com.svg" alt="" />
          <span>{station.name}</span>
        </div>
        <span className="w-[80px] text-end text-[22px] font-bold">
          {station.sales}m<sup>3</sup>
        </span>
      </div>
      <div className="flex items-center w-full h-[6px] relative bg-[#f4dbd4] rounded-[5px]">
        <span
          className="absolute h-full bg-[#ff7f5c] rounded-[5px]"
          style={{ width: `${50}%` }}
        ></span>
      </div>
    </li>
  );
}

export default StationSalesCard;
