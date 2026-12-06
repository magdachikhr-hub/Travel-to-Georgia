import TicketRowSkeleton from "./TicketRowSkeleton";

function TicketsLoading() {
  return (
    <div className="mt-7 rounded-2xl border border-[#eeeeee] px-3 mb-25 lg:mb-35">
      <div className="hidden grid-cols-[2fr_1fr_0.7fr_0.7fr] gap-4 border-b border-[#eeeeee] px-2 py-5 text-[14px] text-[#858585] md:grid">
        <span>Tour Name</span>
        <span className="md:ml-2">Payment Method</span>
        <span>Price</span>
        <span>Status</span>
      </div>

      <TicketRowSkeleton />
      <TicketRowSkeleton />
      <TicketRowSkeleton />
    </div>
  );
}

export default TicketsLoading;
