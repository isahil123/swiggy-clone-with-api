import { Link } from "react-router-dom";
export default function Header() {
  return (
    <header className="bg-[#ff5200] font-serif">
      <div className="flex justify-between container mx-auto py-8">
        <img
          className="w-40 h-12"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"
        ></img>
        <div className=" text-white text-base  font-bold flex gap-15 items-center">
          <a href="https://www.swiggy.com/corporate/" target="_blank">
            Swiggy Corporate
          </a>
          <a href="https://partner.swiggy.com/login#/swiggy" target="_blank">
            Partner with US
          </a>
          <a className="border border-white py-3 px-4 rounded-2xl">
            Get the App
          </a>
          <a className="border border-black bg-black py-3 px-4 rounded-2xl">
            Login
          </a>
        </div>
      </div>
      <div className="relative  pt-16 pb-8">
        <img
          className="h-110 w-60 absolute top-0 left-0"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"
        ></img>
        <img
          className="h-110 w-60 absolute top-0 right-0"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"
        ></img>
        <div className="w-[40%] text-5xl text-white font-bold container mx-auto py-8 text-center">
          Order food. Discover best restaurants. Swiggy it!
        </div>
        <div className="max-w-[85%] container mx-auto flex gap-5 mt-10">
          <input
            className="bg-amber-50 text-xl px-6 py-4 w-[40%] rounded-2xl"
            placeholder=" &#x1F50D;Jodhpur,Rajsthan"
          ></input>
          <input
            className="bg-amber-50 text-xl px-6 py-4 w-[55%] rounded-2xl"
            placeholder=" &#x1F4CD;Search for restaturant and more"
          ></input>
        </div>
      </div>
      <div className="max-w-[80%] container mx-auto flex">
        <Link to="/restaurant">
          <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/faa6d07d-e43c-4aa1-90d8-eda6c14e467d_Food2BU.png"></img>
        </Link>
        <a href="https://www.swiggy.com/dineout" target="_blank">
          <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/8fa21ee7-affd-43a4-b14d-978c9b372159_DO2BU.png"></img>
        </a>
      </div>
    </header>
  );
}
