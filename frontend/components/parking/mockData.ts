import { ParkingSlot } from "./parking-card";

const zones = ["Zone A", "Zone B", "Zone C", "Zone D", "Zone E"];
const floors = ["Ground Floor", "First Floor", "Second Floor", "Third Floor"];
const vehicleTypes = ["Car", "SUV", "EV", "Motorcycle", "Van"];

const statusPool: ("Available" | "Occupied" | "Reserved" | "Maintenance")[] = [
  "Available", "Available", "Occupied", "Occupied", "Reserved", "Maintenance", "Available"
];

const vehiclePlates = [
  "MH-12-PQ-8821", "DL-3C-AS-4012", "KA-03-MM-5562", "HR-26-BY-9011", "UP-16-TR-2234",
  "KA-51-EF-7761", "MH-14-GH-1090", "DL-1C-ZZ-9999", "KL-07-CD-3321", "AP-28-XY-4455"
];

const names = [
  "John Doe", "Jane Smith", "Robert Johnson", "Emily Davis", "Michael Brown",
  "David Wilson", "Sarah Thomas", "James Anderson", "Patricia Taylor", "Linda Jackson"
];

// Helper to generate a realistic random time
function getRandomEntryTime() {
  const hr = Math.floor(Math.random() * 8) + 1;
  const min = Math.floor(Math.random() * 60).toString().padStart(2, "0");
  return `${hr.toString().padStart(2, "0")}:${min}`;
}

function generateSlots(): ParkingSlot[] {
  const list: ParkingSlot[] = [];
  let plateIndex = 0;

  for (let i = 1; i <= 50; i++) {
    const zoneLetter = String.fromCharCode(65 + Math.floor((i - 1) / 10)); // A, B, C, D, E
    const num = ((i - 1) % 10) + 1;
    const id = `${zoneLetter}-${num.toString().padStart(2, "0")}`;

    // Distribute floors logic
    let floor = floors[0];
    if (zoneLetter === "C") floor = floors[1];
    else if (zoneLetter === "D") floor = floors[2];
    else if (zoneLetter === "E") floor = floors[3];
    else if (num > 5) floor = floors[1]; // A & B slots 6-10 are Floor 1

    const zone = `Zone ${zoneLetter}`;
    const vehicleTypeAllowed = vehicleTypes[(i % vehicleTypes.length)];
    const status = statusPool[i % statusPool.length];

    let vehicleNumber: string | undefined = undefined;
    let entryTime: string | undefined = undefined;
    let reservationStatus: string | undefined = undefined;
    let customerName: string | undefined = undefined;
    let notes = `Standard slot for ${vehicleTypeAllowed}.`;

    if (status === "Occupied") {
      vehicleNumber = vehiclePlates[plateIndex % vehiclePlates.length];
      entryTime = getRandomEntryTime();
      customerName = names[plateIndex % names.length];
      plateIndex++;
    } else if (status === "Reserved") {
      vehicleNumber = vehiclePlates[plateIndex % vehiclePlates.length];
      customerName = names[plateIndex % names.length];
      reservationStatus = "Confirmed";
      plateIndex++;
    } else if (status === "Maintenance") {
      notes = "Sensor calibration and line painting in progress.";
    }

    list.push({
      id,
      zone,
      floor,
      sensorId: `SNS-${1000 + i}`,
      status,
      vehicleNumber,
      entryTime,
      reservationStatus,
      customerName,
      lastUpdated: `${i % 15 + 1}m ago`,
      vehicleTypeAllowed,
      notes
    });
  }
  return list;
}

export const initialSlots = generateSlots();
