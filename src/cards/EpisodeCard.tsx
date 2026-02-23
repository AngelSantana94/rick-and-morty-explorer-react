import type { Episode } from "../types/types";

export const EpisodeCard = ({
  episode,
  onClick,
}: {
  episode: Episode;
  onClick: () => void;
}) => (
  <div
    onClick={onClick}
    className="card w-full bg-white/10 backdrop-blur-md border border-white/20 shadow-xl p-5 hover:border-yellow-400 transition-all cursor-pointer"
  >
    <h2 className="card-title text-yellow-400">{episode.name}</h2>
    <div className="text-sm mt-2">
      <p>
        <span className="font-bold">Episode Code:</span> {episode.episode}
      </p>
      <p>
        <span className="font-bold">Air Date:</span> {episode.air_date}
      </p>
    </div>
    <div className="mt-4 text-xs opacity-50">
      {episode.characters.length} characters
    </div>
  </div>
);
