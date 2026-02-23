import type { BoardItem, Character, Location, Episode } from "../types/types";
import { CharacterCard } from "../cards/CharacterCard";
import { LocationCard } from "../cards/LocationCard";
import { EpisodeCard } from "../cards/EpisodeCard";

interface Props {
  items: BoardItem[];
  onCardClick: (item: BoardItem) => void;
}

function Board({ items, onCardClick }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {items.map((item) => {
        // Character rendering path
        if ("status" in item) {
          return (
            <CharacterCard
              key={`${item.id}-char`}
              character={item as Character}
              onClick={() => onCardClick(item)}
            />
          );
        }

        // Location rendering path
        if ("dimension" in item) {
          return (
            <LocationCard
              key={`${item.id}-loc`}
              location={item as Location}
              onClick={() => onCardClick(item)}
            />
          );
        }

        // Episode rendering path
        if ("air_date" in item) {
          return (
            <EpisodeCard
              key={`${item.id}-epi`}
              episode={item as Episode}
              onClick={() => onCardClick(item)}
            />
          );
        }

        return null;
      })}
    </div>
  );
}

export default Board;
