// import React from "react";
// import { Swiper } from "swiper/react";
// import { Navigation, Pagination } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import "swiper/css/effect-fade";

// const Slider = ({ children, ...settings }) => {
//   return (
//     <div className="relative w-full h-full">
//       <Swiper
//         modules={[Navigation, Pagination, ...(settings.modules || [])]}
//         {...settings}
//         className="w-full h-full"
//       >
//         {children}
//       </Swiper>

//       <style>
//         {`
//           .swiper-button-prev,
//           .swiper-button-next {
//             color: white;
//             background: rgba(0,0,0,0.4);
//             width: 40px;
//             height: 40px;
//             border-radius: 50%;
//           }

//           .swiper-button-prev:after,
//           .swiper-button-next:after {
//             font-size: 16px;
//           }

//           .swiper-pagination-bullet {
//             background: white;
//             opacity: 0.7;
//           }

//           .swiper-pagination-bullet-active {
//             background: white;
//             opacity: 1;
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default Slider;

import React from "react";
import { Swiper } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const Slider = ({ children, ...settings }) => {
  return (
    <div className="relative w-full h-full">
      <Swiper
        modules={[Navigation, Pagination, ...(settings.modules || [])]}
        navigation={true}
        pagination={{ clickable: true }}
        loop={true}
        {...settings}
        className="w-full h-full"
      >
        {children}
      </Swiper>

      <style>
        {`
          /* 🔥 arrows FIX */
          .swiper-button-prev,
          .swiper-button-next {
            z-index: 999 !important;
            color: white;
            background: rgba(0,0,0,0.5);
            width: 42px;
            height: 42px;
            border-radius: 50%;
          }

          .swiper-button-prev {
            left: 15px !important;
          }

          .swiper-button-next {
            right: 15px !important;
          }

          .swiper-button-prev:after,
          .swiper-button-next:after {
            font-size: 16px;
          }

          /* 🔥 dots FIX */
          .swiper-pagination {
            bottom: 20px !important;
            z-index: 999 !important;
          }

          .swiper-pagination-bullet {
            background: white;
            opacity: 0.7;
          }

          .swiper-pagination-bullet-active {
            opacity: 1;
          }
        `}
      </style>
    </div>
  );
};

export default Slider;