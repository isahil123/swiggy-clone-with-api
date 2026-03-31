import { DineData } from "../utils/DIneData";
import DineCard from "./DineCard";

export default function DineOption() {
  return (
    <div className="w-[80%] mx-auto mt-20">
      <h1 className="text-[48px] font-extrabold  mb-6">
        Discover best restaurants on Dineout
      </h1>
      <div className="flex flex-nowrap overflow-x-auto mt-5 gap-4">
        {DineData.map((restaurant) => (
          <DineCard key={restaurant.info.id} restdata={restaurant}></DineCard>
        ))}
      </div>
    </div>
  );
}
