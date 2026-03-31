import { useEffect, useState } from "react";
import { imageGridCards } from "../utils/Fooddata";
import Link from "react-router-dom";
import RestCard from "./restCard";
import Shimmer from "./Shimmer";
import Icon from "./Icon";

export default function Restaurant() {
  const [restdata, setrestdata] = useState([]);
  const [Icondata, setIcondata] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const proxyUrl = "https://cors-anywhere.herokuapp.com/";
      const target =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=26.221287655367334&lng=73.01784809678793&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";
      const data = await fetch(proxyUrl + target);
      const json = await data.json();

      setrestdata(
        json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants || [],
      );
      setIcondata(json?.data?.cards[0]?.card?.card?.imageGridCards?.info || []);
    }
    fetchData();
  }, []);
  //idhr dalenge shimmer effect
  if (restdata.length === 0) {
    return <Shimmer />;
  }
  return (
    <div>
      <div>
        <div className="w-[80%] mx-auto">
          <p className="text-3xl font-bold mb-4 ml-1.5 mt-10">
            what's on your mind?
          </p>
          <div className="flex flex-nowrap overflow-x-auto gap-8 pb-8 scrollbar-hide scroll-smooth snap-x snap-mandatory ">
            {Icondata.map((rest) => (
              <div key={rest.id} className="flex-shrink-0 snap-start">
                <Icon rest={rest} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="w-[80%] mx-auto mt-5 mb-0.5">
        <p className="text-3xl font-bold mb-4 ml-1.5">Restaurant Data:</p>
      </div>

      <div className="w-[80%] container mx-auto flex flex-wrap mt-20 gap-2">
        {restdata.map((rest) => (
          <RestCard key={rest.info.id} rest={rest}></RestCard>
        ))}
      </div>
    </div>
  );
}
