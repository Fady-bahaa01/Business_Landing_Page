import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

import image from "../assets/hero+section+bg.jpeg";
const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const validation = Yup.object({
  name: Yup.string().required("Name is required"),

  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),

  subject: Yup.string().required("Subject is required"),

  message: Yup.string(),
});

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full py-12.5 scroll-mt-16"
      style={{
        backgroundImage: `url(${image})`,
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-[#1C1C3F]/70"></div>

      <div className="relative z-10 flex justify-center">
        <div className="container max-w-285 px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* /////////////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////////////// */}

            <div className="text-white">
              <h2 className="font-merriweather font-extralight text-5xl leading-[1.4em] max-w-125">
                Ask Us Anything.
                <br />
                Anytime.
              </h2>

              <p className="font-montserrat font-light text-lg leading-9 text-white max-w-125 mt-10">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ut
                elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus
                leo.
              </p>

              <div className="mt-14 space-y-7 font-opensans text-lg">
                <div className="flex items-center gap-5">
                  <span className="text-gold text-2xl">➤</span>
                  <span className="font-montserrat font-light text-[16px] text-white">
                    123 Street, USA
                  </span>
                </div>

                <div className="flex items-center gap-5">
                  <span className="text-gold text-2xl">✉</span>
                  <span className="font-montserrat font-light text-[16px] text-white">
                    info@fadybahaa.com
                  </span>
                </div>

                <div className="flex items-center gap-5">
                  <span className="text-gold text-2xl">☎</span>
                  <span className="font-montserrat font-light text-[16px] text-white">
                    +20 120 054 7053
                  </span>
                </div>

                <div className="flex items-center gap-5">
                  <span className="text-gold text-2xl">▣</span>
                  <span className="font-montserrat font-light text-[16px] text-white">
                    +1 234 567 8910
                  </span>
                </div>
              </div>
            </div>

            {/* /////////////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////////////// */}

            <div className="bg-white  border-l-4 border-gold p-4 sm:p-8">
              <Formik
                initialValues={initialValues}
                validationSchema={validation}
                onSubmit={(values, { resetForm }) => {
                  console.log(values);

                  alert("Your message has been sent successfully!");

                  resetForm();
                }}
              >
                {({ isSubmitting }) => (
                  <Form className="space-y-6 ">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[#333] text-lg mb-2"
                      >
                        Your name
                      </label>

                      <Field
                        id="name"
                        name="name"
                        type="text"
                        className="w-full h-12 border border-gray-300 px-3 outline-none focus:border-[#DDBB6A] text-black"
                      />

                      <ErrorMessage
                        name="name"
                        component="p"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[#333] text-lg mb-2"
                      >
                        Your email
                      </label>

                      <Field
                        id="email"
                        name="email"
                        type="email"
                        className="w-full h-12 border border-gray-300 px-3 outline-none focus:border-[#DDBB6A] text-black"
                      />

                      <ErrorMessage
                        name="email"
                        component="p"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-[#333] text-lg mb-2"
                      >
                        Subject
                      </label>

                      <Field
                        id="subject"
                        name="subject"
                        type="text"
                        className="w-full h-12 border border-gray-300 px-3 outline-none focus:border-gold text-black"
                      />

                      <ErrorMessage
                        name="subject"
                        component="p"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-[#333] text-lg mb-2"
                      >
                        Your message (optional)
                      </label>

                      <Field
                        as="textarea"
                        id="message"
                        name="message"
                        rows="7"
                        className="w-full border border-gray-300 p-3 outline-none focus:border-gold resize-none text-black"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gold text-white font-bold px-8 py-4 hover:bg-[#1C1C3F] transition-colors"
                    >
                      SEND
                    </button>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
