import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Board from "./components/Board";
import Pagination from "./components/Pagination";
import ScrollToTop from "./components/ScrollToTop";
import type {
  BoardItem,
  Info,
  Character,
  Episode,
  Location,
} from "./types/types";
import Logo from "./assets/title.png";
import Characters from "./assets/characters.png";
import Locations from "./assets/locations.png";
import Episodes from "./assets/episodes.png";

const API_BASE = "https://rickandmortyapi.com/api";

function App() {
  /* --- UI & Application State --- */
  const [isIntro, setIsIntro] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadingExtra, setLoadingExtra] = useState(false);
  const [endpoint, setEndpoint] = useState("character");

  /* --- Data Persistence State --- */
  const [items, setItems] = useState<BoardItem[]>([]);
  const [info, setInfo] = useState<Info | null>(null);
  const [selectedItem, setSelectedItem] = useState<BoardItem | null>(null);
  const [extraData, setExtraData] = useState<any[]>([]);

  /* --- Filtering & Search State --- */
  const [searchName, setSearchName] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [filterEpisode, setFilterEpisode] = useState("");
  const [allLocations, setAllLocations] = useState<Location[]>([]);
  const [allEpisodes, setAllEpisodes] = useState<Episode[]>([]);

  /* Fetch initial lists for filter dropdowns */
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        const fetchFullList = async (type: string) => {
          const res = await fetch(`${API_BASE}/${type}`);
          const data = await res.json();
          const ids = Array.from({ length: data.info.count }, (_, i) => i + 1);
          const resAll = await fetch(`${API_BASE}/${type}/${ids.join(",")}`);
          return await resAll.json();
        };

        const [locs, eps] = await Promise.all([
          fetchFullList("location"),
          fetchFullList("episode"),
        ]);
        setAllLocations(Array.isArray(locs) ? locs : [locs]);
        setAllEpisodes(Array.isArray(eps) ? eps : [eps]);
      } catch (error) {
        console.error("Initialization error:", error);
      }
    };
    loadFilterOptions();
  }, []);

  /* Main data fetching handler */
  const fetchData = useCallback(async (url: string) => {
    setLoading(true);
    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.error) {
        setItems([]);
        setInfo(null);
      } else {
        setItems(data.results || (Array.isArray(data) ? data : [data]));
        setInfo(data.info || null);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  /* Search logic including cross-reference filters */
  const performSearch = useCallback(async () => {
    if (isIntro) return;

    if (endpoint !== "character" || (!filterLocation && !filterEpisode)) {
      const query = searchName ? `?name=${searchName}` : "";
      fetchData(`${API_BASE}/${endpoint}${query}`);
      return;
    }

    setLoading(true);
    try {
      let characterIds: string[] | null = null;

      if (filterLocation) {
        const res = await fetch(`${API_BASE}/location/${filterLocation}`);
        const data = await res.json();
        characterIds = data.residents.map((u: string) => u.split("/").pop());
      }

      if (filterEpisode) {
        const res = await fetch(`${API_BASE}/episode/${filterEpisode}`);
        const data = await res.json();
        const ids = data.characters.map((u: string) => u.split("/").pop());
        characterIds = characterIds
          ? characterIds.filter((id) => ids.includes(id))
          : ids;
      }

      if (characterIds && characterIds.length > 0) {
        const res = await fetch(
          `${API_BASE}/character/${characterIds.join(",")}`,
        );
        const data = await res.json();
        let results = Array.isArray(data) ? data : [data];

        if (searchName) {
          results = results.filter((c) =>
            c.name.toLowerCase().includes(searchName.toLowerCase()),
          );
        }
        setItems(results);
        setInfo(null);
      } else {
        setItems([]);
      }
    } catch (error) {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [endpoint, searchName, filterLocation, filterEpisode, isIntro, fetchData]);

  useEffect(() => {
    performSearch();
  }, [performSearch]);

  /* Modal content loader for related items */
  useEffect(() => {
    if (!selectedItem) {
      setExtraData([]);
      return;
    }

    const fetchRelatedData = async () => {
      setLoadingExtra(true);
      let urls: string[] = [];
      let target = "";

      if ("status" in selectedItem) {
        urls = (selectedItem as Character).episode;
        target = "episode";
      } else if ("residents" in selectedItem) {
        urls = (selectedItem as Location).residents;
        target = "character";
      } else if ("characters" in selectedItem) {
        urls = (selectedItem as Episode).characters;
        target = "character";
      }

      const ids = urls.map((url) => url.split("/").pop());
      if (ids.length > 0) {
        try {
          const res = await fetch(`${API_BASE}/${target}/${ids.join(",")}`);
          const data = await res.json();
          setExtraData(Array.isArray(data) ? data : [data]);
        } catch (e) {
          console.error(e);
        }
      }
      setLoadingExtra(false);
    };

    fetchRelatedData();
  }, [selectedItem]);

  /* Navigation handler */
  const handleNavigation = (newEndpoint: string) => {
    setIsIntro(false);
    setEndpoint(newEndpoint);
    window.scrollTo(0, 0);
  };

  return (
    <div
      className={`min-h-screen bg-[#0a0a0a]/45 text-white ${isIntro ? "overflow-hidden fixed inset-0" : ""}`}
    >
      {!isIntro && (
        <Navbar
          setEndpoint={handleNavigation}
          currentEndpoint={endpoint}
          searchName={searchName}
          setSearchName={(val) => {
            setIsIntro(false);
            setSearchName(val);
          }}
          filterLocation={filterLocation}
          setFilterLocation={(val) => {
            setIsIntro(false);
            setFilterLocation(val);
          }}
          filterEpisode={filterEpisode}
          setFilterEpisode={(val) => {
            setIsIntro(false);
            setFilterEpisode(val);
          }}
          allLocations={allLocations}
          allEpisodes={allEpisodes}
          onSearch={performSearch}
          onTitleClick={() => {
            setIsIntro(true);
            setSearchName("");
            setFilterEpisode("");
            setFilterLocation("");
          }}
        />
      )}

      <main
        className={`container mx-auto px-4 ${isIntro ? "h-screen flex items-center justify-center" : "py-8"}`}
      >
        {isIntro ? (
          /* Landing Intro View */
          <div className="flex flex-col items-center justify-center w-full max-w-5xl animate-fadeIn">
            <div
              className="relative mb-6 group cursor-pointer transition-transform hover:scale-105"
              onClick={() => handleNavigation("character")}
            >
              <img
                src={Logo}
                alt="Rick and Morty"
                className="max-w-[280px] md:max-w-md"
              />
              <div className="absolute inset-0 bg-portal-green/30 blur-[80px] rounded-full -z-10 group-hover:bg-portal-green/50 transition-all"></div>
            </div>

            {/* Selection Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl px-6 justify-items-center mx-auto">
              <button
                onClick={() => handleNavigation("character")}
                className="animate-float delay-1 transition-all group relative p-2"
              >
                <img
                  src={Characters}
                  alt="Characters"
                  className="w-32 h-32 md:w-48 md:h-48 object-contain group-hover:scale-110 transition-transform drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:drop-shadow-[0_0_30px_rgba(50,255,50,0.5)]"
                />
              </button>

              <button
                onClick={() => handleNavigation("location")}
                className="animate-float delay-1 transition-all group relative p-2"
              >
                <img
                  src={Locations}
                  alt="Locations"
                  className="w-32 h-32 md:w-48 md:h-48 object-contain group-hover:scale-110 transition-transform drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:drop-shadow-[0_0_35px_rgba(96,165,250,0.5)]"
                />
              </button>

              <button
                onClick={() => handleNavigation("episode")}
                className="animate-float delay-1 transition-all group relative p-2"
              >
                <img
                  src={Episodes}
                  alt="Episodes"
                  className="w-32 h-32 md:w-48 md:h-48 object-contain group-hover:scale-110 transition-transform drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:drop-shadow-[0_0_35px_rgba(250,204,21,0.5)]"
                />
              </button>
            </div>
          </div>
        ) : (
          /* Content Board View */
          <>
            {loading ? (
              <div className="flex justify-center p-20">
                <span className="loading loading-ring loading-xl text-portal-green"></span>
              </div>
            ) : items.length > 0 ? (
              /* --- RESULTS VIEW --- */
              <>
                <Board items={items} onCardClick={setSelectedItem} />
                {info && (
                  <Pagination
                    prev={info.prev}
                    next={info.next}
                    pages={info.pages}
                    onPageChange={fetchData}
                  />
                )}
              </>
            ) : (
              /* --- NO RESULTS MESSAGE --- */
              <div className="flex flex-col items-center justify-center p-20 animate-fadeIn">
                <h2 className="text-2xl md:text-3xl font-bold text-portal-green tracking-tighter opacity-80 uppercase">
                  No specimens found
                </h2>
                <p className="text-white/40 font-light mt-2 text-center">
                  The central curve has no records of this search. <br />
                  Try another name or filter.
                </p>
              </div>
            )}
          </>
        )}
      </main>

      {/* Item Details Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fadeIn">
          <div className="bg-white/10 backdrop-blur-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/20 shadow-2xl relative">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 btn btn-circle btn-sm bg-white/10 border-none text-portal-green hover:bg-white/20"
            >
              ✕
            </button>

            <div className="p-8 flex flex-col md:flex-row gap-8 items-center border-b border-white/10">
              {"image" in selectedItem && (
                <img
                  src={selectedItem.image}
                  className="w-48 h-48 rounded-2xl border-2 border-portal-green shadow-lg shadow-portal-green/20"
                  alt=""
                />
              )}
              <div className="text-center md:text-left flex-1">
                <h2 className="text-5xl font-black text-white mb-4 tracking-tighter">
                  {selectedItem.name}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-lg opacity-80 font-light">
                  {"status" in selectedItem && (
                    <>
                      <p>
                        <span className="text-portal-green font-medium">
                          Status:
                        </span>{" "}
                        {selectedItem.status}
                      </p>
                      <p>
                        <span className="text-portal-green font-medium">
                          Species:
                        </span>{" "}
                        {selectedItem.species}
                      </p>
                      <p>
                        <span className="text-portal-green font-medium">
                          Origin:
                        </span>{" "}
                        {selectedItem.origin.name}
                      </p>
                    </>
                  )}
                  {"dimension" in selectedItem && (
                    <>
                      <p>
                        <span className="text-blue-400 font-medium">Type:</span>{" "}
                        {selectedItem.type}
                      </p>
                      <p>
                        <span className="text-blue-400 font-medium">
                          Dimension:
                        </span>{" "}
                        {selectedItem.dimension}
                      </p>
                    </>
                  )}
                  {"air_date" in selectedItem && (
                    <>
                      <p>
                        <span className="text-yellow-400 font-medium">
                          Air Date:
                        </span>{" "}
                        {selectedItem.air_date}
                      </p>
                      <p>
                        <span className="text-yellow-400 font-medium">
                          Episode:
                        </span>{" "}
                        {selectedItem.episode}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold mb-6">
                {"status" in selectedItem
                  ? "Featured Episodes"
                  : "Characters found here"}
              </h3>
              {loadingExtra ? (
                <div className="flex justify-center py-20">
                  <span className="loading loading-infinity loading-lg text-portal-green"></span>
                </div>
              ) : (
                <div
                  className={
                    "status" in selectedItem
                      ? "grid gap-3"
                      : "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4"
                  }
                >
                  {extraData.map((data) =>
                    "status" in data ? (
                      <div
                        key={data.id}
                        className="bg-white/5 p-3 rounded-2xl border border-white/10 flex flex-col items-center text-center hover:bg-white/10 transition-all cursor-pointer group"
                      >
                        <img
                          src={data.image}
                          className="w-full aspect-square object-cover rounded-xl mb-2 group-hover:scale-105 transition-transform"
                          alt=""
                        />
                        <p className="text-xs font-bold truncate w-full">
                          {data.name}
                        </p>
                        <span
                          className={`text-[10px] ${data.status === "Alive" ? "text-green-400" : "text-red-400"}`}
                        >
                          {data.status}
                        </span>
                      </div>
                    ) : (
                      <div
                        key={data.id}
                        className="p-4 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center hover:bg-white/10 transition-all border-l-4 border-l-portal-green"
                      >
                        <span className="font-medium text-white/90">
                          {data.name}
                        </span>
                        <span className="text-xs font-mono text-portal-green/70">
                          {data.episode}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <ScrollToTop />
    </div>
  );
}

export default App;
