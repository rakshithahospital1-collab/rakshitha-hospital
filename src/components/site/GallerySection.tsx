import corridorCasualty from "@/assets/hospital/corridor-casualty.jpg";
import admissionRoom from "@/assets/hospital/admission-room.jpg";
import otEntrance from "@/assets/hospital/operation-theatre-entrance.jpg";
import labReception from "@/assets/hospital/lab-reception.jpg";
import operationTheatre from "@/assets/hospital/operation-theatre.jpg";
import pharmacyCorridor from "@/assets/hospital/pharmacy-corridor.jpg";
import wardBeds from "@/assets/hospital/ward-beds.jpg";
import roomsCorridor from "@/assets/hospital/rooms-corridor.jpg";
import consultationRoom from "@/assets/hospital/consultation-room.jpg";
import wardTwinBeds from "@/assets/hospital/ward-twin-beds.jpg";
import casualtyCubicles from "@/assets/hospital/casualty-cubicles.jpg";
import patientRoomMonitor from "@/assets/hospital/patient-room-monitor.jpg";
import icuCorridorDesk from "@/assets/hospital/icu-corridor-desk.jpg";
import pharmacyCounter from "@/assets/hospital/pharmacy-counter.jpg";
import entranceRamp from "@/assets/hospital/entrance-ramp.jpg";
import wardGreen from "@/assets/hospital/ward-green.jpg";
import waitingArea from "@/assets/hospital/waiting-area.jpg";
import pharmacyWindow from "@/assets/hospital/pharmacy-window.jpg";
import ecgEchoRoom from "@/assets/hospital/ecg-echo-room.jpg";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/** Real photographs of Rakshitha Hospital. */
export const galleryCategories = [
  {
    id: "interiors",
    label: "Reception & Corridors",
    photos: [
      { src: waitingArea, alt: "Reception counter and waiting area at Rakshitha Hospital" },
      { src: icuCorridorDesk, alt: "Help desk and corridor leading to the ICU" },
      { src: corridorCasualty, alt: "Reception desk and corridor leading to the casualty rooms" },
      { src: roomsCorridor, alt: "Corridor with inpatient rooms and the admission desk" },
      { src: pharmacyCorridor, alt: "Corridor with wheelchairs leading to the hospital pharmacy" },
      { src: entranceRamp, alt: "Wheelchair-accessible entrance ramp and seating area" },
    ],
  },
  {
    id: "rooms-wards",
    label: "Rooms & Wards",
    photos: [
      { src: patientRoomMonitor, alt: "Private patient room with bedside monitor and oxygen supply" },
      { src: admissionRoom, alt: "Patient admission room with curtained beds" },
      { src: wardTwinBeds, alt: "Twin-sharing ward room with curtained beds and monitor" },
      { src: wardBeds, alt: "General ward with curtained inpatient beds" },
      { src: wardGreen, alt: "Ward beds with oxygen points and privacy curtains" },
      { src: casualtyCubicles, alt: "Casualty observation cubicles with curtains" },
      { src: consultationRoom, alt: "Doctor's consultation room at Rakshitha Hospital" },
    ],
  },
  {
    id: "ot-diagnostics",
    label: "OT & Diagnostics",
    photos: [
      { src: otEntrance, alt: "Entrance to the operation theatre at Rakshitha Hospital" },
      { src: operationTheatre, alt: "Operation theatre with surgical lights, monitors and C-arm" },
      { src: labReception, alt: "Diagnostic laboratory and sample collection desk" },
      { src: ecgEchoRoom, alt: "ECG and 2D echo room with examination couch" },
    ],
  },
  {
    id: "pharmacy",
    label: "Pharmacy",
    photos: [
      { src: pharmacyCounter, alt: "In-house pharmacy counter with stocked medicine shelves" },
      { src: pharmacyWindow, alt: "Pharmacy dispensing window and consultant doctors' timings board" },
    ],
  },
];


export function GallerySection() {
  return (
    <div>
      <Tabs defaultValue="interiors" className="mt-2">

        <TabsList className="h-auto flex-wrap gap-1 p-1">
          {galleryCategories.map((c) => (
            <TabsTrigger key={c.id} value={c.id} className="min-h-10 px-4 text-[15px]">
              {c.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {galleryCategories.map((c) => (
          <TabsContent key={c.id} value={c.id} className="mt-6">
            <h3 className="sr-only">{c.label}</h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.photos.map((photo, i) => (
                <li
                  key={`${c.id}-${i}`}
                  className="overflow-hidden rounded-lg border border-border bg-card"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={1600}
                    height={900}
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
