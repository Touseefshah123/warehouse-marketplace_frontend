"use client";
import TypographyComponent from "@/components/common/TypographyComponent";
import StyledDivider from "@/components/common/StyledDivider";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { useBuyerBookingTimeline } from "@/hooks/buyer/buyerBookings.hooks";

type Props = {
  bookingId: string;
};

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const TimelineRow = ({ date, label }: { date: string; label: string }) => (
  <div className="flex items-center gap-2 sm:gap-3 py-2 border-b border-gray-100 last:border-0">
    <span className="text-xs sm:text-sm font-normal text-[#1A2B23] w-20 sm:w-24 shrink-0 bg-white">
      {date}
    </span>
    <span className="w-5 h-5 rounded-full bg-[#006747] border-2 border-white shrink-0 shadow-[0_0_0_2px_#006747]" />
    <span className="flex-1 text-xs sm:text-sm font-normal text-[#1A2B23] bg-[#F4F7F6] border border-gray-200 rounded-lg px-2 py-2 h-9 flex items-center">
      {label}
    </span>
  </div>
);

const ActivityTimeline = ({ bookingId }: Props) => {
  const { data, isLoading, error } = useBuyerBookingTimeline(bookingId);
  const timeline = data ?? [];

  return (
    <div className="bg-white rounded-xl p-3 flex flex-col gap-3 shadow-[0px_1px_3px_0px_#0000001A]">
      <div>
        <TypographyComponent className="font-bold text-[#1A2B23]">
          Activity Timeline
        </TypographyComponent>
        <StyledDivider />
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-4">
          <DotLoader />
        </div>
      )}

      {error && (
        <p className="text-sm text-red-500 py-4 text-center">{error.message}</p>
      )}

      {!isLoading && !error && (
        <div className="flex flex-col">
          {timeline.length === 0 ? (
            <p className="text-sm text-[#1A2B23] py-4 text-center">
              No activity yet.
            </p>
          ) : (
            timeline.map((item, i) => (
              <TimelineRow key={i} date={fmt(item.date)} label={item.event} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ActivityTimeline;
