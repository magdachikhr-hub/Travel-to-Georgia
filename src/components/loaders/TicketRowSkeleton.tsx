function TicketRowSkeleton() {
  return (
    <div className="grid animate-pulse grid-cols-1 gap-3 border-b border-[#eeeeee] py-3 last:border-b-0 md:grid-cols-[2fr_1fr_0.7fr_0.7fr] md:items-center md:gap-4">
      <div className="flex gap-3.5">
        <div className="h-19 w-28 flex-none rounded-lg bg-[#E2E8F0]" />
        <div>
          <div className="h-5 w-48 max-w-full rounded bg-[#E2E8F0]" />
          <div className="mt-3.5 h-3.5 w-32 rounded bg-[#E2E8F0]" />
          <div className="mt-3 h-3.5 w-16 rounded bg-[#E2E8F0]" />
        </div>
      </div>

      <div className="h-7.5 w-36 rounded bg-[#E2E8F0] md:ml-2" />
      <div className="h-3.5 w-20 rounded bg-[#E2E8F0]" />
      <div className="h-3.5 w-24 rounded bg-[#E2E8F0]" />
    </div>
  );
}

export default TicketRowSkeleton;
