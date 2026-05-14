import "./App.css";
import Content from "./components/Content";
import Header from "./components/Header";
import SideBar from "./components/SideBar";

// import PresentFilter from "./components/PresentFilter";
// import ListCont from "./components/ListCont";
// import RightSide from "./components/RightSide";
// import DataCell from "./components/DataCell";

function App() {
  const items = [
    { id: 1, name: "Station 1" },
    { id: 2, name: "Station 2" },
    { id: 3, name: "Station 3" },
    { id: 4, name: "Station 4" },
    { id: 5, name: "Station 5" },
    { id: 6, name: "Station 6" },
    { id: 7, name: "Station 7" },
    { id: 8, name: "Station 8" },
    { id: 9, name: "Station 9" },
    // { id: 10, name: "Station 10" },
  ];

  return (
    <div
      className="grid grid-cols-5 grid-rows-5 w-screen h-screen app font-[Montserrat]"
      style={{
        gridTemplateColumns: "115px repeat(4, 1fr)",
        gridTemplateRows: "125px repeat(4, 1fr)",
      }}
    >
      <SideBar />
      <Header />
      <Content items={items} />
    </div>
    // <span>hello</span>
  );
}

export default App;
