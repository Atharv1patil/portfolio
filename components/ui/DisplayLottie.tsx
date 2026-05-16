"use client";
import  Lottie  from "lottie-react";
import { useEffect, useRef } from "react";

interface DisplayLottieProps {
  animationData: any;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  style?: React.CSSProperties;
}

export default function DisplayLottie({
  animationData,
  className = "",
  loop = true,
  autoplay = true,
  style,
}: DisplayLottieProps) {
  const lottieRef = useRef<any>(null);

  useEffect(() => {
    if (lottieRef.current) {
      lottieRef.current.setSpeed(1);
    }
  }, []);

  return (
    <Lottie
      lottieRef={lottieRef}
      animationData={animationData}
      loop={loop}
      autoplay={autoplay}
      className={className}
      style={style}
    />
  );
}