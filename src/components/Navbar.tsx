import Logo from "../assets/title.png";
import Character from "../assets/characters.png";
import Location from "../assets/locations.png";
import Episode from "../assets/episodes.png";

interface NavbarProps {
  setEndpoint: (value: string) => void;
  currentEndpoint: string;
  searchName: string;
  setSearchName: (v: string) => void;
  filterLocation: string;
  setFilterLocation: (v: string) => void;
  filterEpisode: string;
  setFilterEpisode: (v: string) => void;
  allLocations: any[];
  allEpisodes: any[];
  onSearch: () => void;
  onTitleClick: () => void;
}

function Navbar({
  setEndpoint,
  currentEndpoint,
  searchName,
  setSearchName,
  filterLocation,
  setFilterLocation,
  filterEpisode,
  setFilterEpisode,
  allLocations,
  allEpisodes,
  onTitleClick,
}: NavbarProps) {
  /* Dynamic visual state helper */
  const getGlowFilter = (id: string) => {
    const isActive = currentEndpoint === id;
    if (!isActive) return " hover:opacity-70 transition-all opacity-40";

    switch (id) {
      case "character":
        return "drop-shadow-[0_0_15px_rgba(151,206,76,1)] ";
      case "location":
        return "drop-shadow-[0_0_15px_rgba(96,165,250,1)] ";
      case "episode":
        return "drop-shadow-[0_0_15px_rgba(168,85,247,1)] ";
      default:
        return "";
    }
  };

  return (
    <>
      {/* Main Navigation Bar */}
      <nav className="navbar bg-[oklch(28.2%_0.091_267.935)]/80 backdrop-blur-md shadow-md px-4 flex flex-col md:flex-row justify-between sticky top-0 z-50 min-h-0 py-0.5 border-b border-white/10">
        {/* Logo Section */}
        <div className="flex-none flex justify-center md:justify-start md:mr-[-2rem]">
          <img
            src={Logo}
            alt="logo"
            className="w-45 md:w-28 object-contain cursor-pointer transition-transform hover:scale-105"
            onClick={onTitleClick}
          />
        </div>

        {/* Search and Filters Section */}
        <div className="flex-1 w-full md:w-auto flex justify-center px-0">
          <form
            className="flex flex-col md:flex-row gap-1 w-full max-w-2xl justify-center items-center py-0"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              className="input input-bordered input-xs md:input-sm w-full md:w-64 bg-white/5 border-white/20 text-white focus:border-portal-green"
              placeholder={`Search ${currentEndpoint}...`}
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />

            <div className="flex flex-row gap-1 w-full md:w-auto">
              {currentEndpoint === "character" && (
                <>
                  <select
                    className="select select-bordered select-xs md:select-sm flex-1 bg-[#1a1c20] border-white/20 text-white focus:border-portal-green"
                    value={filterLocation}
                    onChange={(e) => setFilterLocation(e.target.value)}
                  >
                    <option value="">All Locations</option>
                    {allLocations.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name}
                      </option>
                    ))}
                  </select>

                  <select
                    className="select select-bordered select-xs md:select-sm flex-1 bg-[#1a1c20] border-white/20 text-white focus:border-portal-green"
                    value={filterEpisode}
                    onChange={(e) => setFilterEpisode(e.target.value)}
                  >
                    <option value="">All Episodes</option>
                    {allEpisodes.map((ep) => (
                      <option key={ep.id} value={ep.id}>
                        {ep.name}
                      </option>
                    ))}
                  </select>
                </>
              )}
            </div>
          </form>
        </div>

        {/* Desktop Navigation Icons */}
        <div className="hidden md:flex flex-none ml-2">
          <ul className="flex flex-row items-center gap-6">
            <li
              className="cursor-pointer"
              onClick={() => setEndpoint("character")}
            >
              <img
                src={Character}
                alt="character"
                className={`w-20 h-auto transition-all duration-300 ${getGlowFilter("character")}`}
              />
            </li>
            <li
              className="cursor-pointer"
              onClick={() => setEndpoint("location")}
            >
              <img
                src={Location}
                alt="location"
                className={`w-20 h-auto transition-all duration-300 ${getGlowFilter("location")}`}
              />
            </li>
            <li
              className="cursor-pointer"
              onClick={() => setEndpoint("episode")}
            >
              <img
                src={Episode}
                alt="episode"
                className={`w-20 h-auto transition-all duration-300 ${getGlowFilter("episode")}`}
              />
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Portal */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-[oklch(28.2%_0.091_267.935)]/90 backdrop-blur-md border-t border-white/10 z-50 py-1">
        <ul className="flex flex-row justify-around items-center">
          <li
            onClick={() => setEndpoint("character")}
            className="flex flex-col items-center"
          >
            <img
              src={Character}
              alt="character"
              className={`w-16 h-auto transition-all duration-300 ${getGlowFilter("character")}`}
            />
          </li>
          <li
            onClick={() => setEndpoint("location")}
            className="flex flex-col items-center"
          >
            <img
              src={Location}
              alt="location"
              className={`w-16 h-auto transition-all duration-300 ${getGlowFilter("location")}`}
            />
          </li>
          <li
            onClick={() => setEndpoint("episode")}
            className="flex flex-col items-center"
          >
            <img
              src={Episode}
              alt="episode"
              className={`w-16 h-auto transition-all duration-300 ${getGlowFilter("episode")}`}
            />
          </li>
        </ul>
      </div>
    </>
  );
}

export default Navbar;
