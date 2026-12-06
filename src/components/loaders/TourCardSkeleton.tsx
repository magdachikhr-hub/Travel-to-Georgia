function TourCardSkeleton() {
  return (
    <div className="w-65 flex-none animate-pulse">
      <div className="h-77 w-full rounded-2xl bg-[#E2E8F0]" />
      <div className="mt-5 h-5 w-3/4 rounded bg-[#E2E8F0]" />
      <div className="mt-3 flex justify-between">
        <div className="h-3.5 w-24 rounded bg-[#E2E8F0]" />
        <div className="h-3.5 w-16 rounded bg-[#E2E8F0]" />
      </div>
      <div className="mt-3 h-3.5 w-full rounded bg-[#E2E8F0]" />
      <div className="mt-2 h-3.5 w-5/6 rounded bg-[#E2E8F0]" />
      <div className="mt-4 h-4 w-20 rounded bg-[#E2E8F0]" />
    </div>
  );
}

export default TourCardSkeleton;
