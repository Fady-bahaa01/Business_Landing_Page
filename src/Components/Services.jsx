import { FaLongArrowAltRight } from "react-icons/fa";
import ServicesCards from "./ServicesCards";
export default function Services() {
  return (
    <div
      className="w-full md:mb-25 pt-12.5 pb-7.5 lg:pt-37.5 lg:pb-37.5 bg-darkblue flex justify-center items-center"
      id="services"
    >
      <div className="container max-w-81.75 md:max-w-172.25 lg:max-w-285">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="p-2.5 md:p-1.25 lg:pr-31.25 ">
            <div>
              <p className="text-[18px] text-center md:text-start font-light font-montserrat text-white">
                Solutions
              </p>
              <div className="h-2.5"></div>
              <h2 className="text-[37px] md:text-[50px] text-center md:text-start font-merriweather font-light text-white leading-[1.4em]">
                Explore What We Are Doing Better
              </h2>
            </div>
            <div className="h-[60px] lg:h-[90px]"></div>
            <p className="text-[14px] text-center md:text-start text-white font-montserrat font-normal leading-7">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin
              rutrum euismod dolor, ultricies aliquam nulla off maxfr mous
              accumsan.
            </p>
            <div className="h-[60px] lg:h-[90px]"></div>
            <button className="ml-auto mr-auto md:ml-0 md:mr-0 py-3 px-6 flex items-center gap-2.5 text-center text-darkblue font-medium font-roboto text-[15px] bg-gold hover:bg-white transition duration-200 cursor-pointer">
              Services <FaLongArrowAltRight />
            </button>
          </div>
          <ServicesCards />
        </div>
      </div>
    </div>
  );
}
