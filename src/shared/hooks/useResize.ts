import { useEffect } from "react";

const useResize = (
  callback: (width: number, height: number) => void,
  deps: any[] = [],
) => {
  useEffect(() => {
    const handleResize = () => {
      callback(window.innerWidth, window.innerHeight);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, deps);
};

export default useResize;
