export type Zone = "A" | "B" | "C";

export interface KPIStats {
  totalRevenue: number;
  todaysRevenue: number;
  weeklyRevenue: number;
  monthlyRevenue: number;
  yearlyRevenue: number;
  avgDurationMinutes: number;
  avgOccupancyRate: number; // percent
  peakHour: string;
}

export interface ReportItem {
  id: string;
  name: string;
  generatedBy: string;
  createdAt: string;
  fileType: "PDF" | "CSV" | "XLSX";
  status: "Ready" | "Processing" | "Failed";
}
