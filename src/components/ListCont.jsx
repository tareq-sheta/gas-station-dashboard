import ListItem from "./ListItem";

function ListCont({ items }) {
  return (
    <div className="flex flex-col gap-[10px] h-full list pr-[25px]">
      {items.map((item) => (
        <ListItem key={item.id}>{item.name}</ListItem>
      ))}
    </div>
  );
}

export default ListCont;
