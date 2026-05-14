import StationSalesCard from "./StationSalesCard";

function SalesList({ stations }) {
  return (
    <ul className="flex flex-col gap-[20px] items-center justify-start w-[350px] text-[#3D5161] h-[250px] pr-[40px] saleslist">
      {stations.map((station) => (
        <StationSalesCard key={station.id} station={station} />
      ))}
    </ul>
  );
}

export default SalesList;
