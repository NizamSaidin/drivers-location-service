import fs from "fs";
import path from "path";

type DriverLocation = {
  driver_id: string;
  latitude: number;
  longitude: number;
  time_offset_sec: number;
};

const filePath = path.join(__dirname, "./driver_location_log.json");
const data: DriverLocation[] = JSON.parse(fs.readFileSync(filePath, "utf8"));
const API_URL = "http://localhost:3030/location";

// Group by time_offset_sec
// This allows us to send all locations for the same second in one batch
const grouped: Record<number, DriverLocation[]> = {};
for (const item of data) {
  if (!grouped[item.time_offset_sec]) {
    grouped[item.time_offset_sec] = [];
  }
  grouped[item.time_offset_sec].push(item);
}

const uniqueSeconds = Object.keys(grouped)
  .map(Number)
  .sort((a, b) => a - b);

for (const sec of uniqueSeconds) {
  const delay = sec * 1000;
  const batch = grouped[sec];

  setTimeout(() => {
    // using Promise.all to send all requests in parallel
    // this to mimic real use case where multiple drivers report their location at the same time
    Promise.all(
      batch.map(async (item) => {
        try {
          const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              driver_id: item.driver_id,
              latitude: item.latitude,
              longitude: item.longitude,
            }),
          });

          if (res.ok) {
            console.log(`T+${sec}s → Sent for ${item.driver_id}`);
          } else {
            console.error(
              `T+${sec}s → Failed for ${item.driver_id}:`,
              await res.text()
            );
          }
        } catch (err: any) {
          console.error(
            `T+${sec}s → Error for ${item.driver_id}:`,
            err.message
          );
        }
      })
    );
  }, delay);
}
