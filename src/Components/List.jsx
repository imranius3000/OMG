import { useState } from "react";
import OurContext from "./OurContext";

const List = ({ children }) => {
  const [things, setThings] = useState(["book", "dice", "pen"]);

  return (
    <OurContext.Provider value={{ things, setThings }}>
      {children}
    </OurContext.Provider>
  );
};

export default List;
