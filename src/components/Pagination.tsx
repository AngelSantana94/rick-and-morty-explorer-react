interface PaginationProps {
  prev: string | null;
  next: string | null;
  pages: number;
  onPageChange: (url: string) => void;
}

function Pagination({ prev, next, pages, onPageChange }: PaginationProps) {
  const getCurrentPage = () => {
    if (next)
      return parseInt(new URL(next).searchParams.get("page") || "1") - 1;
    if (prev)
      return parseInt(new URL(prev).searchParams.get("page") || "1") + 1;
    return 1;
  };

  const currentPage = getCurrentPage();

  const getPageNumbers = () => {
    const items = [];
    for (
      let i = Math.max(1, currentPage - 2);
      i <= Math.min(pages, currentPage + 2);
      i++
    ) {
      items.push(i);
    }
    return items;
  };

  const baseUrl = next ? next.split("?")[0] : prev ? prev.split("?")[0] : "";

  return (
    <div className="flex justify-center pb-18  md:py-4">
      <div className="join border border-white/20 shadow-xl bg-white/10 backdrop-blur-md">
        {/* BOTÓN PREV */}
        <button
          className="join-item btn btn-sm md:btn-md bg-[#1a2c3d] text-white disabled:opacity-30 border-none"
          onClick={() => prev && onPageChange(prev)}
          disabled={!prev}
        >
          «
        </button>

        {getPageNumbers().map((num) => (
          <button
            key={num}
            className={`join-item btn btn-sm md:btn-md border-none ${
              num === currentPage
                ? "bg-portal-green text-black"
                : "bg-[#1a2c3d] text-white hover:bg-white/20"
            }`}
            onClick={() => onPageChange(`${baseUrl}?page=${num}`)}
          >
            {num}
          </button>
        ))}

        {/* BOTTON NEXT */}
        <button
          className="join-item btn btn-sm md:btn-md bg-[#1a2c3d] text-white disabled:opacity-30 border-none"
          onClick={() => next && onPageChange(next)}
          disabled={!next}
        >
          »
        </button>
      </div>
    </div>
  );
}

export default Pagination;
