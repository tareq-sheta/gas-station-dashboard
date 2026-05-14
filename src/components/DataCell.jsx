function DataCell() {
  return (
    <div className="flex flex-col justify-center p-[30px] pr-[35px] pl-[35px] w-[270px] h-full bg-white rounded-[24px] font-[system-ui]">
      <div className="flex items-center gap-[5px]">
        <span className="text-[35px] font-[system-ui] h-[45px]">71,028</span>
        <span className="text-[22px] font-[system-ui] relative top-[5px]">
          EGP
        </span>
      </div>
      <span className="text-[17px] font-[system-ui] font-bold">
        Total Value
      </span>
      <div className="flex items-center gap-[10px] justify-between text-red-500 w-[40px]">
        <i className="fa-solid fa-caret-down"></i>
        <span>2%</span>
      </div>
    </div>
  );
}

export default DataCell;
