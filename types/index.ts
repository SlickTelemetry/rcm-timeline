export type TimelineItemType = {
  id: number;
  title: string;
  description?: string;
  time: string;
};

export type RaceDataItem = {
  Time: number;
  Category: string;
  Message: string;
  Status: string | null;
  Flag: string | null;
  Scope: string | null;
  Sector: number | null;
  RacingNumber: string | null;
  Lap: number;
};
