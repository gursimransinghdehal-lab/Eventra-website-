// "use client";
// import React, { useRef, useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, EffectFade, Navigation } from "swiper/modules";
// import { useNavigate } from "react-router-dom";

// const EventSlider = ({ events = [] }) => {
//   const swiperRef = useRef(null);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const navigate = useNavigate();

//   return (
//     <div className="relative w-full h-[70vh] overflow-hidden rounded-2xl z-0">
//       <Swiper
//         modules={[Autoplay, EffectFade, Navigation]}
//         effect="fade"
//         speed={600}
//         loop
//         autoplay={{ delay: 4000 }}
//         onSwiper={(swiper) => (swiperRef.current = swiper)}
//         onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
//         navigation={{
//           nextEl: ".next-btn",
//           prevEl: ".prev-btn",
//         }}
//         className="h-full"
//       >
//         {events.map((event) => (
//           <SwiperSlide key={event.id}>
//             <div
//               className="relative w-full h-full cursor-pointer"
//               onClick={() => navigate(`/events/details/${event.id}`)}
//             >
//               <img
//                 src={event.image}
//                 alt={event.title}
//                 className="w-full h-full object-cover"
//               />
//               <div className="absolute inset-0 bg-black/40" />
//               <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20 text-white max-w-2xl z-10">
//                 <p className="text-sm text-gray-200 mb-2">
//                   {event.eventDate} • {event.eventTime}
//                 </p>
//                 <h2 className="text-3xl md:text-5xl font-semibold mb-3 leading-tight">
//                   {event.title}
//                 </h2>
//                 <p className="text-sm text-gray-300 mb-4">
//                   {event.description}
//                 </p>
//                 <div className="flex items-center gap-6 text-sm text-gray-200">
//                   <span>{event.address}</span>

//                   <span className="font-semibold text-white">
//                     {event.price}
//                   </span>
//                 </div>
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     navigate(`/events/details/${event.id}`);
//                   }}
//                   className="mt-5 cursor-pointer bg-white text-black px-6 py-2 w-fit rounded-md text-sm font-medium"
//                 >
//                   Book Tickets
//                 </button>
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {/* <button className="prev-btn cursor-pointer absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 text-white w-9 h-9 rounded-full">
//         ‹
//       </button>

//       <button className="next-btn cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 text-white w-9 h-9 rounded-full">
//         ›
//       </button> */}

//       <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-50">
//         {events.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => swiperRef.current?.slideToLoop(index)}
//             className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
//               activeIndex === index
//                 ? "w-6 bg-white"
//                 : "w-2 bg-white/40 hover:bg-white/70"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default EventSlider;




"use client";
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import { useNavigate } from "react-router-dom";

const EventSlider = ({ events = [] }) => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    if (isNaN(date)) return "";
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="relative w-full h-[70vh] overflow-hidden rounded-2xl z-0">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation]}
        effect="fade"
        speed={600}
        loop={events.length > 1}
        autoplay={{ delay: 4000 }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        navigation={{
          nextEl: ".next-btn",
          prevEl: ".prev-btn",
        }}
        className="h-full"
      >
        {events.map((event) => (
          <SwiperSlide key={event._id}>
            <div
              className="relative w-full h-full cursor-pointer"
              onClick={() => navigate(`/events/details/${event._id}`)}
            >
              <img
                src={
                  event.photo
                    ? `http://localhost:4000/uploads/images/${event.photo}`
                    : "/placeholder.jpg"
                }
                alt={event.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/40" />

              <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20 text-white max-w-2xl z-10">
                <p className="text-sm text-gray-200 mb-2">
                  {formatDate(event.eventDate)} • {event.eventTime}
                </p>

                <h2 className="text-3xl md:text-5xl font-semibold mb-3 leading-tight">
                  {event.title}
                </h2>

                <p className="text-sm text-gray-300 mb-4">
                  {event.description}
                </p>

                <div className="flex items-center gap-6 text-sm text-gray-200">
                  <span>{event.address}</span>
                  <span className="font-semibold text-white">
                    {event.price}
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/events/details/${event._id}`);
                  }}
                  className="mt-5 cursor-pointer bg-white text-black px-6 py-2 w-fit rounded-md text-sm font-medium"
                >
                  Book Tickets
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-50">
        {events.map((_, index) => (
          <button
            key={index}
            onClick={() => swiperRef.current?.slideToLoop(index)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              activeIndex === index
                ? "w-6 bg-white"
                : "w-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default EventSlider;