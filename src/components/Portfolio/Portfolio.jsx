import { useState, useEffect } from "react";
import styles from "./Portfolio.module.css";
import { Carousel } from "../Carousel/Carousel";

const videos = import.meta.glob("../../assets/Portfolio/Desktop/*.mp4");
const thumbnails = import.meta.glob(
  "../../assets/Portfolio/Desktop/Thumbnails/*.jpg"
);

export const Portfolio = () => {
  const [loadedVideos, setLoadedVideos] = useState({});
  const [loadedThumbnails, setLoadedThumbnails] = useState({});

  const videoNames = [
    "Metatribes-Samurai",
    "Norqain",
    "Unreal-Engine",
    "Montbrillant",
    "Fete-A-La-Maison",
    "Louis-Moinet",
    "Metatribes-Viking",
    "Challenger",
    "Metatribes-Touareg",
    "La-Pierrette",
    "Lacoste",
    "Swatch",
    "Paul-Forrest",
  ];

  useEffect(() => {
    const loadAssets = async () => {
      const videoPromises = videoNames.map(async (name) => {
        const path = `../../assets/Portfolio/Desktop/${name}.mp4`;
        if (videos[path]) {
          const module = await videos[path]();
          return [name, module.default];
        }
        return null;
      });

      const thumbnailPromises = videoNames.map(async (name) => {
        const path = `../../assets/Portfolio/Desktop/Thumbnails/${name}.jpg`;
        if (thumbnails[path]) {
          const module = await thumbnails[path]();
          return [name, module.default];
        }
        return null;
      });

      const loadedVideoEntries = (await Promise.all(videoPromises)).filter(
        Boolean
      );
      const loadedThumbnailEntries = (
        await Promise.all(thumbnailPromises)
      ).filter(Boolean);

      setLoadedVideos(Object.fromEntries(loadedVideoEntries));
      setLoadedThumbnails(Object.fromEntries(loadedThumbnailEntries));
    };

    loadAssets();
  }, []);

  const firstCarouselVideos = [
    "Metatribes-Samurai",
    "Norqain",
    "Unreal-Engine",
    "Montbrillant",
    "Fete-A-La-Maison",
    "Louis-Moinet",
    "Metatribes-Viking",
  ].map((name) => loadedVideos[name]);

  const secondCarouselVideos = [
    "Challenger",
    "Metatribes-Touareg",
    "La-Pierrette",
    "Lacoste",
    "Swatch",
    "Paul-Forrest",
  ].map((name) => loadedVideos[name]);

  const firstCarouselPosters = [
    "Metatribes-Samurai",
    "Norqain",
    "Unreal-Engine",
    "Breitling",
    "Fete-A-La-Maison",
    "Louis-Moinet",
    "Metatribes-Viking",
  ].map((name) => loadedThumbnails[name]);

  const secondCarouselPosters = [
    "Challenger",
    "Metatribes-Touareg",
    "La-Pierrette",
    "Lacoste",
    "Swatch",
    "Paul-Forrest",
  ].map((name) => loadedThumbnails[name]);

  return (
    <>
      {Object.keys(loadedVideos).length > 0 &&
        Object.keys(loadedThumbnails).length > 0 && (
          <>
            <Carousel
              videos={firstCarouselVideos}
              posters={firstCarouselPosters}
              className={styles.firstCarousel}
            />
            <Carousel
              videos={secondCarouselVideos}
              posters={secondCarouselPosters}
              className={styles.secondCarousel}
              startInMiddle={true}
              startOffset={100}
              direction="left"
            />
          </>
        )}
    </>
  );
};

export default Portfolio;
