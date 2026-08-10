import corridorCasualty from "@/assets/hospital/corridor-casualty.jpg.asset.json";
import admissionRoom from "@/assets/hospital/admission-room.jpg.asset.json";
import otEntrance from "@/assets/hospital/operation-theatre-entrance.jpg.asset.json";
import labReception from "@/assets/hospital/lab-reception.jpg.asset.json";
import operationTheatre from "@/assets/hospital/operation-theatre.jpg.asset.json";
import pharmacyCorridor from "@/assets/hospital/pharmacy-corridor.jpg.asset.json";
import wardBeds from "@/assets/hospital/ward-beds.jpg.asset.json";
import roomsCorridor from "@/assets/hospital/rooms-corridor.jpg.asset.json";
import consultationRoom from "@/assets/hospital/consultation-room.jpg.asset.json";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/** Real photographs of Rakshitha Hospital. */
export const galleryCategories = [
  {
    id: "interiors",
    label: "Interiors",
    photos: [
      { src: corridorCasualty.url, alt: "Reception desk and corridor leading to the casualty rooms" },
      { src: roomsCorridor.url, alt: "Corridor with inpatient rooms and the admission desk" },
      { src: pharmacyCorridor.url, alt: "Corridor with wheelchairs leading to the hospital pharmacy" },
    ],
  },
  {
    id: "rooms-wards",
    label: "Rooms & Wards",
    photos: [
      { src: admissionRoom.url, alt: "Patient admission room with curtained beds" },
      { src: wardBeds.url, alt: "General ward with curtained inpatient beds" },
      { src: consultationRoom.url, alt: "Doctor's consultation room at Rakshitha Hospital" },
    ],
  },
  {
    id: "ot-diagnostics",
    label: "OT & Diagnostics",
    photos: [
      { src: otEntrance.url, alt: "Entrance to the operation theatre at Rakshitha Hospital" },
      { src: operationTheatre.url, alt: "Operation theatre with surgical lights, monitors and C-arm" },
      { src: labReception.url, alt: "Diagnostic laboratory and sample collection desk" },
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
