export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  filter?: "valley" | "bright" | "warm" | "aqua" | "exterior";
  wide?: boolean;
  /** Keeps portrait shots framed when the gallery crops to 4:3. */
  objectPosition?: string;
};

export const lodgeGallery: GalleryImage[] = [
  {
    src: "/images/lodge-exterior.jpg",
    alt: "Azur Dolphin Lodge exterior with mint green walls and balcony",
    caption: "The lodge exterior",
    filter: "exterior",
    wide: true,
  },
  {
    src: "/images/lodge-entrance.jpg",
    alt: "Private entrance door with security gate",
    caption: "Private entrance",
    filter: "bright",
  },
  {
    src: "/images/bedroom-queen.jpg",
    alt: "Bedroom with a double bed and dolphin-themed bedding",
    caption: "Cozy bedroom with a double bed",
    filter: "warm",
  },
  {
    src: "/images/bedroom-corner.jpg",
    alt: "Bedroom corner with a wall-mounted television, curtains, and dolphin bedding",
    caption: "Bedroom with television and curtains",
    filter: "warm",
    objectPosition: "center 22%",
  },
  {
    src: "/images/kitchen-dining.jpg",
    alt: "Self-catering kitchenette and dining table",
    caption: "Kitchen & dining for easy self-catering",
    filter: "bright",
  },
  {
    src: "/images/bathroom-bath.jpg",
    alt: "Full bathroom with bath, basin and bidet",
    caption: "Expansive bathroom with bath and shower",
    filter: "warm",
  },
  {
    src: "/images/lounge-art.jpg",
    alt: "Lounge area with dolphin canvas artwork",
    caption: "Living space with sleeper couch",
    filter: "aqua",
  },
  {
    src: "/images/valley-view.jpg",
    alt: "Partial valley views over green Garden Route hills",
    caption: "Partial valley views from the lodge",
    filter: "valley",
  },
  {
    src: "/images/bathroom-vanity.jpg",
    alt: "Bathroom vanity with vessel basin and lace curtains",
    caption: "Bright vanity space",
    filter: "warm",
  },
  {
    src: "/images/bedroom-light.jpg",
    alt: "Built-in wardrobe with a full-length mirror door",
    caption: "Wardrobe with a full-length mirror",
    filter: "bright",
  },
  {
    src: "/images/bedroom-headboard.jpg",
    alt: "Carved floral motif on the bedroom headboard",
    caption: "Detail on the bedroom headboard",
    filter: "warm",
  },
  {
    src: "/images/kitchen-counter.jpg",
    alt: "Kitchen counter with toaster oven, microwave and kettle",
    caption: "Well-equipped kitchen appliances",
    filter: "bright",
  },
  {
    src: "/images/bathroom-shower.jpg",
    alt: "Glass shower stall in the tiled bathroom",
    caption: "Separate shower",
    filter: "warm",
  },
  {
    src: "/images/bedroom-tv.jpg",
    alt: "Bedroom with wall-mounted television and soft curtains",
    caption: "In-room television",
    filter: "bright",
  },
  {
    src: "/images/hair-dryer.jpg",
    alt: "Hair dryer beside a wooden oval mirror",
    caption: "Hair dryer and mirror",
    filter: "warm",
  },
  {
    src: "/images/dedicated-parking.jpg",
    alt: "Lodge front with garage doors and dedicated off-road parking",
    caption: "Dedicated off-road parking",
    filter: "exterior",
  },
];
