import image from "../assets/hero+section+bg.jpeg";

export default function HeroPage() {
  return (
    <div
      className="w-full h-[447px]  md:h-[715px] "
      style={{
        backgroundImage: `url(${image})`,
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
        backgroundSize: `cover`,
        backgroundPosition: `center`,
      }}
    >
      <div className="w-full h-full flex justify-center items-center bg-[#1C1C3F]/70">
        <div className="w-125 flex flex-col gap-5 pt-4 pb-4 ">
          <h1 className="font-opensans text-center text-[50px] md:text-[73px] font-normal leading-13 md:leading-19">
            We Are Here For You
          </h1>
          <p className="font-opensans w-full text-center text-[16px] font-normal">
            Let’s take the first step together and help you build your presence.
            We are here every step of the way.
          </p>
        </div>
      </div>
    </div>
  );
}
