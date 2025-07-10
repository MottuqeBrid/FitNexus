import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const reviews = [
  {
    name: 'John Doe',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    comment: 'FitNexus changed my life! The trainers are amazing, and the classes are motivating.',
  },
  {
    name: 'Sarah Johnson',
    photo: 'https://randomuser.me/api/portraits/women/65.jpg',
    comment: 'Love the atmosphere and support from the community. Highly recommend joining!',
  },
  {
    name: 'Michael Smith',
    photo: 'https://randomuser.me/api/portraits/men/75.jpg',
    comment: 'Best fitness platform I’ve ever used. Great programs, easy to follow.',
  },
  {
    name: 'Emily Clark',
    photo: 'https://randomuser.me/api/portraits/women/22.jpg',
    comment: 'Their personalized training helped me reach my goals faster than ever.',
  },
  {
    name: 'Chris Evans',
    photo: 'https://randomuser.me/api/portraits/men/45.jpg',
    comment: 'Fantastic platform, excellent trainers, and very well organized!',
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-base-200">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          What Our Members Say
        </h2>

        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <div className="bg-base-100 rounded-lg shadow-lg p-6 h-full flex flex-col justify-between">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={review.photo}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <h3 className="font-semibold text-lg">{review.name}</h3>
                </div>
                <p className="text-gray-600">"{review.comment}"</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
