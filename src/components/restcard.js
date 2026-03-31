export default function RestCard({ rest }) {
  const info = rest.info;

  return (
    <div className="w-72 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.03] cursor-pointer overflow-hidden">
      <div className="relative">
        <img
          className="w-full h-40 object-cover"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            info.cloudinaryImageId
          }
          alt={info.name}
        />
      </div>

      <div className="p-4">
        <h2 className="text-lg font-bold truncate">{info.name}</h2>

        <p className="text-gray-500 text-sm truncate">
          {info.cuisines.join(", ")}
        </p>

        <p className="text-gray-400 text-sm mt-1 truncate">{info.locality}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-sm font-medium text-gray-700">
            ⏱ {info.sla.deliveryTime} mins
          </span>

          <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded-md font-semibold">
            {info.avgRating} ★
          </span>
        </div>
      </div>
    </div>
  );
}
