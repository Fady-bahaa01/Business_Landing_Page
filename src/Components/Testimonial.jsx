import TestImage from "../assets/team2.jpeg";

export default function Testimonial() {
  return (
    <div className="w-full mb-25 mt-25 flex justify-center items-center">
      <div className="container max-w-81.75 md:max-w-172.25 lg:max-w-285">
        <div className="w-full flex flex-col md:flex-row gap-12">
          <div className="w-full md:w-33/100">
            <p className="text-[16px] lg:text-[18px] font-montserrat font-light text-[#7A7A7A]">
              What People Say About Us
            </p>
            <h2 className="text-[42px] md:text-[36px] lg:text-[53px] pl-4.25 mt-4 border-l-4 border-gold font-light font-merriweather text-[#1C1C3F] leading-[1.4em]">
              Client Testimonial
            </h2>
          </div>
          <div className="pr-5 mt-auto">
            <p className="w-full  pb-5  text-[#7A7A7A] text-[16px] font-roboto  font-normal  leading-7">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
            <div className="flex gap-2.5">
              <img
                src={TestImage}
                alt="testimage"
                className="w-15 h-15 rounded-full object-cover"
              />
              <div className="flex flex-col justify-center">
                <h3 className="font-roboto text-[14px] text-[#6EC1E4] font-semibold">
                  John Doe
                </h3>
                <p className="text-[11.9px] text-[#54595f] font-roboto font-normal">
                  Designer
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
