// import React, { useEffect, useState, useRef } from "react";
// import Slider from "../../../components/Slider";
// import Loader from "../../../components/Loading";
// import { SwiperSlide } from "swiper/react";
// import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
// import { useEventStore } from "../../../store/eventsStore";
// import { useNavigate } from "react-router-dom";

// const BannerSlider = () => {
//   const navigate = useNavigate();
//   const { fetchTrendingEvents } = useEventStore();

//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const prevRef = useRef(null);
//   const nextRef = useRef(null);
//   const fetchedRef = useRef(false);

// useEffect(() => {
//   // prevents multiple API calls
//   if (fetchedRef.current) return;

//   const loadTrending = async () => {
//     try {
//       fetchedRef.current = true;

//       const data = await fetchTrendingEvents();

//       const today = new Date();
//       today.setHours(0, 0, 0, 0);

//       const filteredEvents = (data || []).filter((event) => {
//         const eventDate = new Date(event.eventDate);

//         const isTrending =
//           event.isTrending === true || event.isTrending === "true";

//         return isTrending && event.status !== "inactive" && eventDate >= today;
//       });

//       setEvents(filteredEvents);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   loadTrending();
// }, []);

//   if (loading) {
//     return (
//       <div className="relative w-full h-[70vh] rounded-2xl overflow-hidden flex items-center justify-center bg-[#0f172a]">
//         <Loader />
//       </div>
//     );
//   }

//   if (events.length === 0) return null;

//   return (
//     <div className="relative w-full h-[70vh] rounded-2xl overflow-hidden">
//       {/* Previous Button */}
//       <button
//         ref={prevRef}
//         className="
//           absolute left-3 top-1/2 -translate-y-1/2 z-20
//           w-12 h-12 flex items-center justify-center
//           rounded-full
//           bg-transparent hover:bg-transparent
//           text-white text-3xl
//           leading-none
//           cursor-pointer
//         "
//       >
//         ‹
//       </button>

//       {/* Next Button */}
//       <button
//         ref={nextRef}
//         className="
//           absolute right-3 top-1/2 -translate-y-1/2 z-20
//           w-12 h-12 flex items-center justify-center
//           rounded-full
//           bg-transparent hover:bg-transparent
//           text-white text-3xl
//           leading-none
//           cursor-pointer
//         "
//       >
//         ›
//       </button>

//       <Slider
//         key={events.length}
//         modules={[Autoplay, EffectFade, Navigation, Pagination]}
//         effect="fade"
//         fadeEffect={{ crossFade: true }}
//         loop={true}
//         speed={700}
//         allowTouchMove={true}
//         navigation={false}
//         onBeforeInit={(swiper) => {
//           swiper.params.navigation.prevEl = prevRef.current;
//           swiper.params.navigation.nextEl = nextRef.current;
//         }}
//         pagination={{ clickable: true }}
//         autoplay={{
//           delay: 3500,
//           disableOnInteraction: false,
//         }}
//       >
//         {events.map((event) => (
//           <SwiperSlide key={event._id || event.id}>
//             <div
//               className="relative w-full h-full cursor-pointer"
//               onClick={() =>
//                 navigate(`/events/details/${event._id || event.id}`)
//               }
//             >
//               {/* Event Image */}
//               <img
//                 src={
//                   event.photo
//                     ? `http://localhost:4000/uploads/images/${event.photo}`
//                     : "https://via.placeholder.com/1200x600"
//                 }
//                 alt={event.title}
//                 className="w-full h-full object-cover"
//               />

//               {/* Overlay */}
//               <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/90 via-[#020617]/70 to-transparent pointer-events-none" />

//               {/* Content */}
//               <div className="absolute inset-0 flex items-center px-6 md:px-16 z-10">
//                 <div className="max-w-xl text-white space-y-4">
//                   {/* Date & Time */}
//                   <p className="text-sm text-gray-300">
//                     {new Date(event.eventDate).toDateString()} •{" "}
//                     {event.eventTime}
//                   </p>

//                   {/* Title */}
//                   <h2 className="text-3xl md:text-5xl font-bold">
//                     {event.title}
//                   </h2>

//                   {/* Description */}
//                   <p className="text-gray-300 line-clamp-2">
//                     {event.description}
//                   </p>

//                   {/* Price */}
//                   <span className="block text-lg font-semibold">
//                     ₹{event.price}
//                   </span>

//                   {/* Button */}
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       navigate(`/events/details/${event._id || event.id}`);
//                     }}
//                     className="
//                       bg-white text-black
//                       cursor-pointer
//                       px-6 py-3 rounded-xl
//                       hover:bg-gray-200
//                       transition
//                       w-fit
//                     "
//                   >
//                     Book tickets
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Slider>
//     </div>
//   );
// };

// export default BannerSlider;




import React, { useEffect, useState, useRef } from "react";
import Slider from "../../../components/Slider";
import Loader from "../../../components/Loading";
import { SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { useEventStore } from "../../../store/eventsStore";
import { useNavigate } from "react-router-dom";

const BannerSlider = () => {
  const navigate = useNavigate();
  const { fetchAllTrendingEvents } = useEventStore();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    // prevents multiple API calls
    if (fetchedRef.current) return;

    const loadTrending = async () => {
      try {
        fetchedRef.current = true;

       const data = await fetchAllTrendingEvents();

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const filteredEvents = (data || []).filter((event) => {
          const eventDate = new Date(event.eventDate);

          const isTrending =
            event.isTrending === true || event.isTrending === "true";

          return (
            isTrending && event.status !== "inactive" && eventDate >= today
          );
        });

        setEvents(filteredEvents);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadTrending();
  }, []);

  if (loading) {
    return (
      <div className="relative w-full h-[70vh] rounded-2xl overflow-hidden flex items-center justify-center bg-[#0f172a]">
        <Loader />
      </div>
    );
  }

  if (events.length === 0) return null;

  return (
    <div className="relative w-full h-[70vh] rounded-2xl overflow-hidden">
      {/* Previous Button */}
      <button
        ref={prevRef}
        className="
          absolute left-3 top-1/2 -translate-y-1/2 z-20
          w-12 h-12 flex items-center justify-center
          rounded-full
          bg-transparent hover:bg-transparent
          text-white text-3xl
          leading-none
          cursor-pointer
        "
      >
        ‹
      </button>

      {/* Next Button */}
      <button
        ref={nextRef}
        className="
          absolute right-3 top-1/2 -translate-y-1/2 z-20
          w-12 h-12 flex items-center justify-center
          rounded-full
          bg-transparent hover:bg-transparent
          text-white text-3xl
          leading-none
          cursor-pointer
        "
      >
        ›
      </button>

      <Slider
        key={events.length}
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={true}
        speed={700}
        allowTouchMove={true}
        navigation={false}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
      >
        {events.map((event) => (
          <SwiperSlide key={event._id || event.id}>
            <div
              className="relative w-full h-full cursor-pointer"
              onClick={() =>
                navigate(`/events/details/${event._id || event.id}`)
              }
            >
              {/* Event Image */}
              <img
                src={
                  event.photo
                    ? `http://localhost:4000/uploads/images/${event.photo}`
                    : "https://via.placeholder.com/1200x600"
                }
                alt={event.title}
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/90 via-[#020617]/70 to-transparent pointer-events-none" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center px-6 md:px-16 z-10">
                <div className="max-w-xl text-white space-y-4">
                  {/* Date & Time */}
                  <p className="text-sm text-gray-300">
                    {new Date(event.eventDate).toDateString()} •{" "}
                    {event.eventTime}
                  </p>

                  {/* Title */}
                  <h2 className="text-3xl md:text-5xl font-bold">
                    {event.title}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-300 line-clamp-2">
                    {event.description}
                  </p>

                  {/* Price */}
                  <span className="block text-lg font-semibold">
                    ₹{event.price}
                  </span>

                  {/* Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/events/details/${event._id || event.id}`);
                    }}
                    className="
                      bg-white text-black
                      cursor-pointer
                      px-6 py-3 rounded-xl
                      hover:bg-gray-200
                      transition
                      w-fit
                    "
                  >
                    Book tickets
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Slider>
    </div>
  );
};

export default BannerSlider;

