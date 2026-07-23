import { useState } from "react";
import { FaArrowDown } from "react-icons/fa";

const questions = [
  {
    question: "What services do you offer?",
    answer:
      "We provide professional web design, responsive website development, SEO, graphic design, and mobile app solutions to help businesses grow online.",
  },
  {
    question: "Can you build a website for my business?",
    answer:
      "Yes. We create custom websites based on your business goals, target audience, and brand identity. Every website is designed to work smoothly across desktop, tablet, and mobile devices.",
  },
  {
    question: "How long does it take to complete a website?",
    answer:
      "The project timeline depends on the size and requirements of the website. A simple business website can usually be completed within a few weeks.",
  },
  {
    question: "Do you provide support after launching the website?",
    answer:
      "Yes. We can provide ongoing support and help with updates, improvements, and technical issues after your website goes live.",
  },
];

export default function FAQ() {
  const [openQuestions, setOpenQuestions] = useState([]);

  const handleQuestion = (index) => {
    setOpenQuestions((prev) => {
      if (prev.includes(index)) {
        return prev.filter((item) => item !== index);
      }

      return [...prev, index];
    });
  };

  return (
    <section className="w-full mt-12 md:mt-37.5 flex justify-center items-center">
      <div className="container max-w-81.75 md:max-w-172.25 lg:max-w-285">
        {/* Heading */}
        <div className="w-full flex flex-col items-center gap-7 mb-16">
          <p className="font-montserrat font-light text-[18px] text-[#7A7A7A] text-center">
            Important Things You Should Know
          </p>

          <h2 className="text-[#1C1C3F] text-[42px] md:text-[53px] font-merriweather font-light text-center">
            Question And Answers
          </h2>
        </div>

        {/* Questions */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-8">
          {questions.map((item, index) => (
            <div key={item.question} className="w-full">
              <button
                onClick={() => handleQuestion(index)}
                className="w-full min-h-21.25 px-5 md:px-6 bg-[#FAFAFA] border-b-2 border-gold flex justify-between items-center text-left"
              >
                <span className="text-[#1C1C3F] text-[18px] md:text-[20px] font-montserrat">
                  {item.question}
                </span>

                <FaArrowDown
                  className={`text-[#1C1C3F] text-lg transition-transform duration-300 ${
                    openQuestions.includes(index) ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ${
                  openQuestions.includes(index)
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 md:px-6 py-5 text-[#7A7A7A] text-[15px] md:text-[16px] leading-7 font-montserrat bg-[#FAFAFA]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
