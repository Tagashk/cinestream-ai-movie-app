import styles from "./MovieCard.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import { genreNames } from "../../Utility/Genres";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500"

function MovieCard({movie}) {

  const geners = genreNames(movie?.genre_ids);
  const title = movie?.title || movie?.name || "Movie";
  return (
    <div className={styles["movie-card-wrapper"]}>
      {/* poster image */}
      <img
        className={styles["poster-image"]}
        src={`${IMAGE_BASE}${movie?.poster_path}`}
        alt={title}
      />

      {/* Hover */}
      <div className={styles["hover-card"]}>
        {/* image */}
        <img
          className={styles["hover-card-image"]}
          src={`${IMAGE_BASE}${movie?.poster_path}`}
          alt=""
        />

        {/* badge */}
        <div className={styles["badge"]}>Recently added</div>

        {/* button */}
        <div className={styles["button"]}>
          <FaCirclePlay
            className={styles["left-buttons"]}
            color="white"
            size={40}
          />
          <BsPlusCircle
            className={styles["left-buttons"]}
            color="white"
            size={40}
          />
          <GoCheckCircleFill
            className={styles["left-buttons"]}
            color="white"
            size={40}
          />
          <IoIosArrowDropdownCircle
            className={styles["right-button"]}
            color="white"
            size={40}
          />
        </div>

        {/* about the the movie desc */}
        <div className={styles["movie-des"]}>
          <span className={styles["tag"]}>U/A 16+</span>
          <span className={styles["tag"]}>{movie?.media_type === "tv" || movie?.name ? "TV" : "Movie"}</span>
          <span className={styles["tag"]}>HD</span>
        </div>

        {/* geners */}
        <div className={styles["geners"]}>
          {geners?.map((gen, index) => {
            return (
              <span key={index}>
                {gen}
                {index < geners.length - 1 && (
                  <span className={styles["dot"]}> • </span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;







//
