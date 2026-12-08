import { Skeleton } from "../ui/skeleton";

const BikeCardSkeleton = () => {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
        <div className="grid grid-cols-2 gap-2 pt-2">
          {[...Array(4)].map((_, idx) => (
            <Skeleton key={idx} className="h-12 rounded-xl" />
          ))}
        </div>
        <Skeleton className="mt-2 h-10 w-full rounded-xl" />
      </div>
    </div>
  );
};

export default BikeCardSkeleton;
