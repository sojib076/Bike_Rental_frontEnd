import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import BikeCard from "../CommonComponents/BikeCard";
import { useGetBikesQuery } from "@/redux/api/api";
import BikeCardSkeleton from "../CommonComponents/BikeCardSkeleton";

type FeaturedBikesProps = {
    _id: string;
    name: string;
    description: string;
    pricePerHour: number;
    isAvailable: boolean;
    cc: number;
    year: number;
    model: string;
    brand: string;
    imgageurl: string;
    quantity: number;
};

const FeaturedBikes = () => {
    const { data, isLoading, refetch } = useGetBikesQuery({ page: 1, limit: 3 });
    const availableBikes = data?.data?.bikes as FeaturedBikesProps[];

    return (
        <section className="section">
            <div className="container">
                <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <span className="eyebrow">Featured</span>
                        <h2 className="section-title mt-4">Ready when you are</h2>
                        <p className="mt-3 max-w-xl text-muted-foreground">
                            Hand-picked bikes from our fleet — serviced, insured, and available to ride today.
                        </p>
                    </div>
                    <Link
                        to="/allbikes"
                        className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                    >
                        View all bikes
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {isLoading
                        ? Array.from({ length: 3 }).map((_, i) => <BikeCardSkeleton key={i} />)
                        : availableBikes?.map((bike, i) => (
                              <div key={bike._id} data-aos="fade-up" data-aos-delay={i * 100}>
                                  <BikeCard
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
                              </div>
                          ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedBikes;
