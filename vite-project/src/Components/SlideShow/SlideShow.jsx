import styles from "./SlideShow.module.css";
import MovieCard from "../MovieCard/MovieCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";


function SlideShow({ title, movies }) {

  return (
    <div>
      <h2 className={styles["title"]}>{title}</h2>
      <div className={styles["Row"]}>
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={10}
          slidesPerView={2.3}
          breakpoints={{
            480: { slidesPerView: 3.3 },
            768: { slidesPerView: 4.3 },
            1024: { slidesPerView: 5.8 },
          }}
        >
          {movies?.filter((movie) => movie.poster_path).map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default SlideShow;
