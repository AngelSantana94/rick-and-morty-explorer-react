import type { Location } from "../types/types";

export const LocationCard = ({
  location,
  onClick,
}: {
  location: Location;
  onClick: () => void;
}) => (
  <div
    onClick={onClick}
    className="card w-full bg-white/10 backdrop-blur-md border border-white/20 shadow-xl p-5 hover:border-blue-400 transition-all cursor-pointer"
  >
    <h2 className="card-title text-blue-400">{location.name}</h2>
    <div className="text-sm mt-2">
      <p>
        <span className="font-bold">Type:</span> {location.type}
      </p>
      <p>
        <span className="font-bold">Dimension:</span> {location.dimension}
      </p>
    </div>
    <div className="mt-4 text-xs opacity-50">
      {location.residents.length} residents
    </div>
  </div>
);
