export default function DineCard({ restdata }) {
  return (
    <div className="w-72 flex-none">
      <a href={restdata?.cta?.link}>
        <div className="relative rounded-2xl overflow-hidden shadow-md cursor-pointer hover:shadow-lg transition duration-200">
          <img
            className="w-full h-44 object-cover"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/" +
              restdata?.info?.mediaFiles?.[0]?.url
            }
            alt={restdata?.info?.name}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

          <p className="absolute bottom-3 left-3 text-white text-lg font-semibold">
            {restdata?.info?.name}
          </p>

          <p className="absolute bottom-3 right-3 bg-white text-green-600 text-sm font-bold px-2 py-1 rounded-md">
            ⭐ {restdata?.info?.rating?.value}
          </p>
        </div>
      </a>
    </div>
  );
}
