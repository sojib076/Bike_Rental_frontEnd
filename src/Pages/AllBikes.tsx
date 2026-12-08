/* eslint-disable @typescript-eslint/no-explicit-any */
import BikeCard from "@/components/CommonComponents/BikeCard";
import BikeCardSkeleton from "@/components/CommonComponents/BikeCardSkeleton";
import { useGetBikesQuery } from "@/redux/api/api";
import {  useState } from "react";
import { FaMotorcycle,  FaSearch } from "react-icons/fa";

const BikeList = () => {
    const [filters, setFilters] = useState({
        brand: "",
        model: "",
        availability: "",
        recentlyAdded:"" ,
    });
    const [searchFilters, setSearchFilters] = useState(filters); 
    const [page, setPage] = useState(1);
    
    const limit = 3;

    const { data, isLoading, refetch } = useGetBikesQuery({
        page,
        limit,
        brand: searchFilters.brand,
        model: searchFilters.model,
        recentlyAdded: filters.recentlyAdded,

    });

    const bikes = data?.data?.bikes;
   
    const currentPage = data?.data?.currentPage || 1;
    const totalPages = data?.data?.totalPages || 1;
    
  

    const handleFilterChange = (e: any) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value,
        });
    };
    const handleSearchClick = () => {
        setSearchFilters(filters);
        setPage(1); 
        refetch();
    };
    
    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setPage((prev) => prev + 1);
            refetch();
        }
    };
    const handlePreviousPage = () => {
        if (currentPage > 1) {
            setPage((prev) => Math.max(prev - 1, 1));
            refetch();
        }
    };

    const [activeTab, setActiveTab] = useState("All");
    

    const handleTabChange = (tab: string) => {
        
        setFilters({
            ...filters,
            recentlyAdded: tab === "Recently" ? "true" : "false", 
        });
        console.log(filters.recentlyAdded);

        setActiveTab(tab);
   
    };
    

    return (
        <div className="min-h-screen bg-background pb-24 pt-28">
            <div className="container">
                <div className="max-w-2xl">
                    <span className="eyebrow">Our fleet</span>
                    <h1 className="section-title mt-4">Find your next ride</h1>
                    <p className="mt-3 text-muted-foreground">
                        Filter by brand or model, then pick the bike that fits your trip.
                    </p>
                </div>

                <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
                    <aside className="h-fit space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft lg:sticky lg:top-24">
                        <h3 className="text-base font-semibold">Filters</h3>

                        <div className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
                            {["All", "Recently"].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => handleTabChange(tab)}
                                    className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                                        activeTab === tab
                                            ? "bg-card text-foreground shadow"
                                            : "text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    {tab === "Recently" ? "New" : tab}
                                </button>
                            ))}
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Brand</label>
                            <div className="relative">
                                <FaMotorcycle className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                <input
                                    type="text"
                                    name="brand"
                                    value={filters.brand}
                                    onChange={handleFilterChange}
                                    onKeyDown={(e) => e.key === "Enter" && handleSearchClick()}
                                    placeholder="e.g. Yamaha"
                                    className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Model</label>
                            <div className="relative">
                                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                <input
                                    type="text"
                                    name="model"
                                    value={filters.model}
                                    onChange={handleFilterChange}
                                    onKeyDown={(e) => e.key === "Enter" && handleSearchClick()}
                                    placeholder="e.g. R15"
                                    className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleSearchClick}
                            className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
                        >
                            Apply filters
                        </button>
                    </aside>

                    <div>
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {isLoading
                                ? Array(3)
                                      .fill(0)
                                      .map((_, index) => <BikeCardSkeleton key={index} />)
                                : bikes?.map((bike: any) => (
                                      <BikeCard
                                          key={bike._id}
                                          id={bike._id}
                                          bikeName={bike.name}
                                          imgageurl={bike.imgageurl}
                                          quantity={bike.quantity}
                                          description={bike.description}
                                          brand={bike.brand}
                                          model={bike.model}
                                          year={bike.year}
                                          maxSpeed={bike.cc}
                                          price={bike.pricePerHour}
                                          refetch={refetch}
                                      />
                                  ))}
                        </div>

                        {!isLoading && !bikes?.length && (
                            <div className="rounded-2xl border border-dashed border-border p-16 text-center text-muted-foreground">
                                No bikes match your filters.
                            </div>
                        )}

                        <div className="mt-10 flex items-center justify-center gap-3">
                            <button
                                onClick={handlePreviousPage}
                                disabled={page === 1}
                                className="rounded-full border border-border px-5 py-2 text-sm font-medium transition hover:bg-accent disabled:pointer-events-none disabled:opacity-40"
                            >
                                ← Previous
                            </button>
                            <span className="text-sm text-muted-foreground">
                                Page <span className="font-semibold text-foreground">{currentPage}</span> of {totalPages}
                            </span>
                            <button
                                onClick={handleNextPage}
                                disabled={currentPage === totalPages}
                                className="rounded-full border border-border px-5 py-2 text-sm font-medium transition hover:bg-accent disabled:pointer-events-none disabled:opacity-40"
                            >
                                Next →
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BikeList;
