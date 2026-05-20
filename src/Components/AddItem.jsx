import { useContext, useState } from "react";
import OurContext from "./OurContext";

const AddItem = () => {
  const [newThing, setNewThing] = useState("");
  const { setThings } = useContext(OurContext);

  const addNewthing = () => {
    setThings((things) => [...things, newThing]);
    setNewThing("");
  };

  return (
    <div>
      <input
        type="text"
        value={newThing}
        onChange={(e) => setNewThing(e.target.value)}
      />
      <button onClick={addNewthing}>Add</button>
    </div>
  );
};

export default AddItem;
