const plans = [
  {
    name: "Starter",
    price: "$29",
    description: "Perfect for small businesses getting started.",
    features: ["Responsive Website", "Basic SEO", "Email Support"],
  },
  {
    name: "Professional",
    price: "$59",
    description: "A complete solution for growing businesses.",
    features: ["Custom Website", "Advanced SEO", "Priority Support"],
    popular: true,
  },
  {
    name: "Business",
    price: "$99",
    description: "Everything you need to grow your business online.",
    features: ["Premium Design", "Full SEO Setup", "24/7 Support"],
  },
];

export default function Pricing() {
  return (
    <section className="bg-white md:mb-25">
      <div className="container max-w-285 mx-auto px-5">

        {/* /////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////// */}
        
        <div className="text-center text-white mb-12">
          <p className="text-sm font-montserrat mb-3 text-[#DDBB6A]">
            Pricing Plans
          </p>

          <h2 className="font-merriweather text-[#1F1E3D] text-4xl mb-4">
            Choose The Right Plan For You
          </h2>

          <p className="max-w-150 mx-auto text-sm text-[#1F1E3D] font-opensans">
            Choose a plan that fits your business needs and helps you grow
            online.
          </p>
        </div>

        {/* /////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////// */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-[#1F1E3D] text-center p-5 md:p-3.75 lg:px-8 lg:py-10 shadow-xl ${
                plan.popular ? "md:scale-105 border-t-4 border-[#DDBB6A]" : ""
              }`}
            >
              {plan.popular && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#DDBB6A] text-white text-xs px-4 py-2 font-roboto">
                  MOST POPULAR
                </span>
              )}

              <h3 className="font-montserrat font-light text-2xl text-white mb-5">
                {plan.name}
              </h3>

              <div className="mb-4">
                <span className="text-4xl font-light font-montserrat text-white">
                  {plan.price}
                </span>

                <span className="text-sm font-montserrat text-white">
                  {" "}
                  / month
                </span>
              </div>

              <p className="text-sm text-white font-montserrat mb-8">
                {plan.description}
              </p>

              <div className="border-t border-gray-200 mb-6"></div>

              <ul className="space-y-4 text-left mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="text-sm text-white font-montserrat flex items-center gap-3"
                  >
                    <span className="text-[#DDBB6A]">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 text-sm font-robototransition-colors ${
                  plan.popular
                    ? "bg-[#DDBB6A] text-white hover:bg-[#caa85a]"
                    : "border border-[#DDBB6A] text-white hover:bg-[#DDBB6A]"
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
