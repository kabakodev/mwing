import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css"; // thème par défaut
import Image from "next/image";

export default function Collaboration() {
  return (
    <section className="container py-5">
      <h2 className="text-center fw-bold mb-5">
        Qu<span className="text-red">elq</span>ues colla
        <span className="text-red">borat</span>ion
      </h2>

      <Splide
        options={{
          type: "loop",
          perPage: 3,
          heightRatio: 0.35,
          width: "100%",
          perMove: 1,
          autoplay: true,
          arrows: true,
          pagination: false,
          gap: "4rem",
          breakpoints: {
            850: {
              perPage: 2,
              heightRatio: 0.5,
              gap: "1rem",
            },
            650: {
              perPage: 1,
              heightRatio: 0.8,
            },
          },
        }}
      >
        {[2, 3, 4, 5, 6].map((i) => (
          <SplideSlide key={i}>
            <div className="w-100 h-100 position-relative" style={{ minHeight: "250px" }}>
              <Image
                src={`/collabo-img-${i}.jpg`}
                alt={`collabo-img-${i}`}
                fill
                sizes={"(max-width: 768px) 100vw, 33vw"}
                style={{ objectFit: "cover", borderRadius: "8px" }}
                priority={i === 2} // met la première en priorité pour le chargement
              />
            </div>
          </SplideSlide>
        ))}
      </Splide>
    </section>
  );
}
