import Item from "./Components/Item";
import List from "./Components/List";
import AddItem from "./Components/AddItem";
function App() {
  return (
    <>
      <div>
        <h1>OUR PACK WITH THINGS</h1>
        <List>
          <Item />
          <AddItem />
        </List>
      </div>
    </>
  );
}

export default App;
