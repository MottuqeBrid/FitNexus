import {
  FaDumbbell,
  FaHeartbeat,
  FaChalkboardTeacher,
  FaUsers,
} from "react-icons/fa";

const features = [
  {
    title: "Expert Trainers",
    description:
      "Train with certified professionals who will guide you every step of your fitness journey.",
    icon: <FaChalkboardTeacher className="text-4xl text-accent" />,
  },
  {
    title: "Modern Equipment",
    description:
      "State-of-the-art equipment to help you get the most out of every workout.",
    icon: <FaDumbbell className="text-4xl text-accent" />,
  },
  {
    title: "Personalized Programs",
    description:
      "Get custom workout and nutrition plans tailored to your specific goals.",
    icon: <FaHeartbeat className="text-4xl text-accent" />,
  },
  {
    title: "Supportive Community",
    description:
      "Join a vibrant community that motivates and holds you accountable.",
    icon: <FaUsers className="text-4xl text-accent" />,
  },
];

const Featured = () => {
  return (
    <section className="py-16 bg-base-200">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Why Choose <span className="text-accent">FitNexus?</span>
        </h2>
        <p className="text-gray-500 mb-12 max-w-2xl mx-auto">
          Discover the features that make us the best choice for your fitness
          journey.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-base-100 shadow-lg rounded-xl p-6 hover:shadow-xl transition duration-300 text-left"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;
