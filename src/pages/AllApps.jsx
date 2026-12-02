import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { appsData } from "../data/appsData";
import AppCard from "../components/AppCard";
import LoadingSpinner from "../components/LoadingSpinner";
import AppNotFound from "../components/AppNotFound";

const AllApps = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setIsSearching(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredApps = appsData.filter((app) =>
    app.title.toLowerCase().includes(debouncedQuery.trim().toLowerCase())
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-5xl font-bold text-[#001931] mb-3">
          Our All Applications
        </h1>
        <p className="text-[#627382] text-sm sm:text-base">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <h2 className="text-lg sm:text-xl font-bold text-[#001931]">
          ({filteredApps.length}) Apps Found
        </h2>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="search Apps"
            className="w-full bg-white border border-gray-300 rounded-md pl-10 pr-4 py-2.5 text-sm text-[#001931] focus:outline-none focus:border-[#632EE3]"
          />
        </div>
      </div>

      {isSearching ? (
        <LoadingSpinner />
      ) : filteredApps.length === 0 ? (
        <AppNotFound
          title="No App Found"
          subtitle={`No applications matched "${debouncedQuery}". Please try a different keyword.`}
          buttonText="Show All Apps"
          onButtonClick={() => setSearchQuery("")}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </section>
  );
};

export default AllApps;
