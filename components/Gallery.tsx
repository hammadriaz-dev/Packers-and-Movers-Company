import Image from "next/image";

type GalleryItem =
  | { type: "image"; src: string; alt: string; label: string }
  | { type: "video"; src: string; label: string };

const galleryItems: GalleryItem[] = [
  {
    type: "image",
    src: "/gallery/packing1.jpg",
    alt: "Furniture packing with stretch wrap and straps",
    label: "Furniture Packing",
  },
  {
    type: "image",
    src: "/gallery/packing2.jpg",
    alt: "Sofa sets wrapped with cardboard and stretch film",
    label: "Sofa Protection",
  },
  { type: "video", src: "/gallery/video1.mp4", label: "Packing Process" },
  { type: "video", src: "/gallery/video4.mp4", label: "Wrapping Items" },
  { type: "video", src: "/gallery/video2.mp4", label: "Loading Furniture" },
  { type: "video", src: "/gallery/video3.mp4", label: "Safe Moving" },
];

export default function Gallery() {
  const images = galleryItems.filter((i): i is Extract<GalleryItem, { type: "image" }> => i.type === "image");
  const videos = galleryItems.filter((i): i is Extract<GalleryItem, { type: "video" }> => i.type === "video");

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-3">
            Our Work
          </p>
          <h2
            className="font-display text-[#0B1F3A] mb-4"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1 }}
          >
            PACKING GALLERY
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            See how we safely pack and move furniture professionally.
          </p>
        </div>

        {/* Images */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto mb-14">
          {images.map((item) => (
            <div
              key={item.src}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 shadow-md hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[1/1.2] w-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0B1F3A]/90 to-transparent p-5">
                <span className="text-white font-bold text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-orange-400 rounded-full inline-block" />
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Video Scroller */}
        <div>
          <h3 className="text-2xl font-bold text-center text-[#0B1F3A] mb-6">
            Packing Videos
          </h3>
          <div className="flex justify-center">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {videos.map((item) => (
                <div
                  key={item.src}
                  className="min-w-[220px] max-w-[220px] rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-white flex-shrink-0"
                >
                  <video
                    src={item.src}
                    controls
                    muted
                    playsInline
                    className="w-full h-[360px] object-cover"
                  />
                  <div className="p-3">
                    <p className="font-semibold text-sm text-[#0B1F3A]">
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">
          {[
            "✅ Premium Stretch Wrap",
            "✅ Heavy-Duty Strapping",
            "✅ Cardboard Protection",
            "✅ Bubble Wrap",
            "✅ Zero Damage Guarantee",
          ].map((b) => (
            <span
              key={b}
              className="bg-orange-50 border border-orange-200 text-orange-700 font-semibold text-sm px-4 py-2 rounded-full"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
