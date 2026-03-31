export default function Icon({ rest }) {
  return (
    <div className="flex flex-col items-center cursor-pointer group flex-shrink-0">
      <div className="transition-all duration-300 hover:scale-105 overflow-hidden">
        <img
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            rest.imageId
          }
          className="w-100 h-100 md:w-24 md:h-24 object-cover"
        ></img>
      </div>
    </div>
  );
}
