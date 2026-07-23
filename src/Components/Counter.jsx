import { useEffect, useRef, useState } from "react";

const counters = [
  {
    number: 3569,
    label: "Projects Delivered",
  },
  {
    number: 96,
    suffix: "%",
    label: "Happy Customers",
  },
  {
    number: 23,
    label: "Vendors",
  },
  {
    number: 70,
    suffix: "%",
    label: "Reach around the World",
  },
];

export default function Counter() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="w-full flex justify-center items-center">
      <div className="container max-w-81.75 md:max-w-172.25 lg:max-w-285">
        <div className="w-full shadow-[0_15px_35px_rgba(0,0,0,0.12)] -mt-15.5 md:-mt-20 bg-white p-3 md:pt-3.75 md:pb-3.75 lg:pt-7 lg:pb-7 flex flex-wrap md:flex-nowrap justify-center border-b-4 border-gold">
          {counters.map((counter, index) => (
            <CounterItem
              key={counter.label}
              {...counter}
              isVisible={isVisible}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function CounterItem({ number, suffix = "", label, isVisible, index }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 1800;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);

      // Ease out animation
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const currentNumber = Math.floor(easeOut * number);

      setCount(currentNumber);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(number);
      }
    };

    const delay = setTimeout(() => {
      requestAnimationFrame(updateCounter);
    }, index * 150);

    return () => clearTimeout(delay);
  }, [isVisible, number, index]);

  return (
    <div
      className={`pb-2 md:pb-0 grow w-43/100 md:min-w-23/100 text-center border-black
    ${index === 0 ? "border-r" : ""}
    ${index === 1 ? "md:border-r" : ""}
    ${index === 2 ? "border-t border-r md:border-t-0" : ""}
    ${index === 3 ? "border-t md:border-t-0" : ""}
  `}
    >
      <h2 className="text-[40px] md:text-[54px] font-roboto text-black font-semibold">
        {count}
        {suffix}
      </h2>

      <p className="text-[11px] md:text-[19px] font-normal font-roboto text-[#54595F]">
        {label}
      </p>
    </div>
  );
}
