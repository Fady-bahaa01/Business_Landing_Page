import image from "../assets/hero+section+bg.jpeg";

export default function StepSection() {
  return (
    <div
      id="about"
      className="w-full h-[427px]  md:h-[606px] "
      style={{
        backgroundImage: `url(${image})`,
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
        backgroundSize: `cover`,
        backgroundPosition: `center`,
      }}
    >
      <div className="w-full h-full pt-12.5 md:pt-0 flex justify-start md:justify-center md:items-center bg-[#1C1C3F]/70">
        <div className="w-[560px] flex flex-col gap-6">
          <p className="font-montserrat font-light text-[18px] text-white text-center">
            Three Steps For Success
          </p>
          <h2 className="font-merriweather font-thin text-[27px] md:text-[50px] text-white leading-[1.4em] text-center">
            We Will Help You Every Step Of The Way
          </h2>
          <p className="font-opensans font-light text-[16px] text-white text-center">
            Let’s take the first step together and help you build your presence.
            We are here every step of the way.
          </p>
        </div>
      </div>
    </div>
  );
}
