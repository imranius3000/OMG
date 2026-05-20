import OurContext from "./OurContext";
import { useContext } from "react";

const Item = () => {
  const { things } = useContext(OurContext);

  return (
    <ul>
      {things.map((thing, index) => (
        <li key={index}>{thing}</li>
      ))}
    </ul>
  );
};

export default Item;
