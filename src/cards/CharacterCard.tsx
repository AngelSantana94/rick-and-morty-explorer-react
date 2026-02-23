import type { Character } from "../types/types";

export const CharacterCard = ({
  character,
  onClick,
}: {
  character: Character;
  onClick: () => void;
}) => (
  <div
    onClick={onClick}
    className="card w-full bg-white/10 backdrop-blur-md border border-white/20 shadow-xl hover:scale-[1.02] transition-all cursor-pointer"
  >
    <figure className="px-4 pt-4">
      <img
        src={character.image}
        alt={character.name}
        className="rounded-xl w-full h-48 object-cover"
      />
    </figure>
    <div className="card-body text-white p-5">
      <h2 className="card-title text-portal-green">{character.name}</h2>
      <div className="text-sm">
        <p>
          <span className="font-bold">Status:</span> {character.status}
        </p>
        <p>
          <span className="font-bold">Species:</span> {character.species}
        </p>
        <p>
          <span className="font-bold">Origin:</span> {character.origin.name}
        </p>
        <p>
          <span className="font-bold">Last Location:</span>{" "}
          {character.location.name}
        </p>
      </div>
    </div>
  </div>
);
