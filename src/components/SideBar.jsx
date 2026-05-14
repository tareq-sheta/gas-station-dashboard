function SideBar() {
  return (
    <div className=" row-span-5 bg-[#FF7F5C] flex flex-col justify-between pt-10 pb-[115px] items-center rounded-tr-[30px] rounded-br-[30px] z-[1] sidebar ">
      <a href="#" className="w-[60px] h-[60px]">
        <img className="w-full h-full" src="/PMS.svg" alt="PMS logo" />
      </a>
      <div className="flex flex-col items-center gap-[40px] w-[40px]">
        <a href="#" className="w-[45px]">
          <img
            className="w-full h-full"
            src="/control-room.svg"
            alt="PMS logo"
          />
        </a>
        <a href="#" className="w-[35px] ">
          <img className="w-full h-full" src="/dashboard.svg" alt="PMS logo" />
        </a>
        <a href="#" className="w-[40px] ">
          <img className="w-full h-full" src="/elements.svg" alt="PMS logo" />
        </a>
        <a href="#" className="w-[40px] ">
          <img className="w-full h-full" src="/settings.svg" alt="PMS logo" />
        </a>
        <a href="#" className="w-[40px] ">
          <img
            className="w-full h-full"
            src="/notifications.svg"
            alt="PMS logo"
          />
        </a>
      </div>
      <a href="#" className="w-[45px] h-[45px]">
        <img className="w-full h-full" src="/logout.svg" alt="PMS logo" />
      </a>
    </div>
  );
}

export default SideBar;
