export default function StepsCard() {
  return (
    <div className="w-full flex justify-center items-center -mt-35">
      <div className="container max-w-81.75 md:max-w-172.25 lg:max-w-285">
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-2.5 ">
          <div className="p-3.75 lg:p-12.5 bg-white border-l-4 border-gold shadow-[0_15px_40px_rgba(28,28,63,0.15)]">
            <h2 className="font-bold text-[50px] font-montserrat text-[#1C1C3F]">
              01
            </h2>
            <h3 className="text-[#7A7A7A] text-[20px] font-montserrat font-normal">
              Understanding Your Business
            </h3>
            <p className="text-[#1C1C3F] font-montserrat text-[16px] font-extralight leading-7 mt-2">
              Lorem ipsum dolor sit amet of, cotns ctetur all of the adip scing
              sed do eiusmod dunt.
            </p>
          </div>
          <div className="p-3.75 lg:p-12.5 bg-white border-r-4 md:border-l-4 border-gold shadow-[0_15px_40px_rgba(28,28,63,0.15)]">
            <h2 className="font-bold text-end md:text-start text-[50px] font-montserrat text-[#1C1C3F]">
              02
            </h2>
            <h3 className="text-[#7A7A7A] text-end md:text-start text-[20px] font-montserrat font-normal">
              Building Your Website
            </h3>
            <p className="text-[#1C1C3F] font-montserrat text-end md:text-start text-[16px] font-extralight leading-7 mt-2">
              Lorem ipsum dolor sit amet of, cotns ctetur all of the adip scing
              sed do eiusmod dunt.
            </p>
          </div>
          <div className="p-3.75 lg:p-12.5 bg-white border-l-4 border-gold shadow-[0_15px_40px_rgba(28,28,63,0.15)]">
            <h2 className="font-bold text-[50px] font-montserrat text-[#1C1C3F]">
              03
            </h2>
            <h3 className="text-[#7A7A7A] text-[20px] font-montserrat font-normal">
              Providing You The Support
            </h3>
            <p className="text-[#1C1C3F] font-montserrat text-[16px] font-extralight leading-7 mt-2">
              Lorem ipsum dolor sit amet of, cotns ctetur all of the adip scing
              sed do eiusmod dunt.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
