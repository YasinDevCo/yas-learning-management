import { useEffect, useState } from "react";

interface UseCarouselProps {
  totalItems: number;
  interval: number;
}

export const useCarousel = ({
  totalItems,
  interval ,
}: UseCarouselProps) => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % totalItems);
    }, interval);

    return () => clearInterval(timer);
  }, [totalItems, interval]);

  return currentImage;
};
