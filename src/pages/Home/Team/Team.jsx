import React from "react";

const trainers = [
  {
    name: "Alex Carter",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    bio: "Certified strength coach with 10+ years of experience in powerlifting and functional training.",
    expertise: ["Strength", "Powerlifting", "Mobility"],
  },
  {
    name: "Sophie Blake",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    bio: "Passionate fitness trainer specializing in HIIT, group workouts, and body transformation.",
    expertise: ["HIIT", "Cardio", "Weight Loss"],
  },
  {
    name: "Jordan Lee",
    photo: "https://randomuser.me/api/portraits/men/65.jpg",
    bio: "Certified yoga and mindfulness instructor helping clients build physical and mental flexibility.",
    expertise: ["Yoga", "Mindfulness", "Flexibility"],
  },
];

const Team = () => {
  return (
    <section className="bg-base-200 py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Meet Our <span className="text-accent">Expert Trainers</span>
        </h2>
        <p className="text-gray-500 mb-10 max-w-2xl mx-auto">
          Our trainers are certified, experienced, and passionate about helping
          you reach your fitness goals.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, idx) => (
            <div
              key={idx}
              className="bg-base-100 rounded-lg shadow-lg p-6 flex flex-col items-center text-center"
            >
              <img
                src={trainer.photo}
                alt={trainer.name}
                className="w-28 h-28 object-cover rounded-full mb-4 border-4 border-accent"
              />
              <h3 className="text-xl font-semibold">{trainer.name}</h3>
              <p className="text-gray-600 text-sm mt-2 mb-4">{trainer.bio}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {trainer.expertise.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-accent text-base px-3 py-1 rounded-full text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
