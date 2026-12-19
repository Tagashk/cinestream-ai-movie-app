import { useEffect, useState } from "react";
import styles from "./Banner.module.css";
import {Play, Info}from 'lucide-react'
import { movieInstance } from "../../Utility/MovieInstance";
import requests from "../../Utility/RequestUrls";



const BANNER_BASE= "https://image.tmdb.org/t/p/original/"


function Banner() {

  const [bannerImage, setBannerImage] = useState({});

  useEffect(() => {
    async function fetchBannerImage() {
      try {
        const request = await movieInstance.get(requests.fetchActionMovies);
        const results = request.data?.results ?? [];
        if (results.length) {
          setBannerImage(results[Math.floor(Math.random() * results.length)]);
        }
      } catch (error) {
        console.error("Could not load the banner movie:", error.message);
      }
    }
    fetchBannerImage();
  }, []);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  const backdrop = bannerImage?.backdrop_path
    ? `url("${BANNER_BASE}${bannerImage.backdrop_path}")`
    : "none";
  const title =
    bannerImage?.title || bannerImage?.name || bannerImage?.original_title;

  return (
    <div
      className={styles["banner"]}
      style={{
        backgroundSize: "cover",
        backgroundImage: backdrop,
        backgroundColor: "#111",
      }}
    >
      <div className={styles["contenets"]}>
        {/* label above the featured title */}
        <div className={styles["featured-label"]}>FEATURED</div>

        {/* title */}
        <h1 className={styles["titel"]}>{title}</h1>

        {/* description */}
        <h1 className={styles["description"]}>
          {truncate(bannerImage?.overview, 120)}
        </h1>

        {/* button */}
        <div className={styles["button-container"]}>
          <button className={styles["button"]}>
            <Play size={30} />
            Play
          </button>
          <button className={styles["button"]}>
            <Info size={30} />
            My list
          </button>
        </div>
      </div>
      {/* fading */}
      <div className={styles["fadding"]}></div>
    </div>
  );
}

export default Banner;
