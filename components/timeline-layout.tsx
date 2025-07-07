import {
  Timeline,
  TimelineItem,
  TimelineTitle,
  TimelineDescription,
  TimelineTime,
  TimelineHeader,
} from "@/components/timeline";

import { TimelineItemType, RaceDataItem } from "@/types";
import { format } from "date-fns";
import data from "@/data.json";

const timelineData: RaceDataItem[] = data as RaceDataItem[];

export const TimelineLayout = () => {
  const groupedData = data.reduce((acc: { [key: number]: RaceDataItem[] }, item) => {
    if (!acc[item.Lap]) {
      acc[item.Lap] = [];
    }
    acc[item.Lap].push(item);
    return acc;
  }, {});

  const sortedLaps = Object.keys(groupedData).sort((a, b) => parseInt(a) - parseInt(b));

  return (
    <Timeline className="mt-8">
      {sortedLaps.map((lap) => (
        <TimelineItem key={lap}>
          <TimelineHeader>
            <TimelineTime>Lap {lap}</TimelineTime>
          </TimelineHeader>
          {
            groupedData[parseInt(lap)].map((item) => (
              <div key={item.Time} className="relative group flex items-start py-2">
                {/* Timestamp */}
                <div className="absolute top-3 w-24 text-right text-xs font-semibold uppercase text-muted-foreground">
                  {format(item.Time, "HH:mm:ss")}
                </div>

                {/* Event details */}
                <div className="ml-[6rem] flex-grow pl-4">
                  <TimelineTitle>{item.Category.toUpperCase()}</TimelineTitle>
                  {item.Message && (
                    <TimelineDescription>{item.Message}</TimelineDescription>
                  )}
                </div>
              </div>
            ))
          }
        </TimelineItem>
      ))}
    </Timeline>
  );
};
