export default function Foodcard({ fooddata }) {
  return (
    <div className="flex flex-col items-center">
      <a href={fooddata?.action?.link}>
        <img
          className="w-40 h-50 object-cover rounded-2xl hover:scale-110 transition "
          src={`https://media-assets.swiggy.com/swiggy/image/upload/${fooddata?.imageId}`}
          alt={fooddata?.action?.text || "food"}
        />
      </a>
      {/* <p className="mt-2 text-sm font-medium text-center">
        {fooddata?.action?.text}
      </p> */}
    </div>
  );
}
