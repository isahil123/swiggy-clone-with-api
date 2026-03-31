import { imageGridCards } from "../utils/Fooddata";
import Foodcard from "./Foodcard";

function Foodoption() {
  return (
    <div className="w-[80%] container mx-auto flex flex-wrap mt-20">
      {" "}
      {/* ← yeh line important */}
      {imageGridCards[0]?.info?.map((item) => (
        <Foodcard key={item.id} fooddata={item} />
      ))}
    </div>
  );
}

export default Foodoption;
