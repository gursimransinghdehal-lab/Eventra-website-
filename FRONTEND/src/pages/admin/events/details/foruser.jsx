import React from "react";
import Layout from "../../home/Layout";

export default function EventDetailsforuser() {
  const event = {
    title: "TATA IPL 2026: Match 40 | Punjab Kings vs Rajasthan Royals",
    dateTime: "Tue, 28 Apr, 7:30 PM",
    venue: "New International Cricket Stadium, Tira",
    gatesOpen: "4:30 PM",
    price: "₹2,750 onwards",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1600",
    description:
      "Punjab Kings square off against the ever-dynamic Rajasthan Royals in a clash that promises tempo from ball one. PBKS, led by Shreyas Iyer, bring serious batting depth and a bowling unit that knows how to create pressure in bursts. Expect attacking starts, aggressive middle-overs intent, and a pace unit ready to test any lineup.",
  };

  return (
    <Layout>
      <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6">
        <div className="max-w-7xl mx-auto">
          {/* Banner */}
          <div className="rounded-2xl overflow-hidden border border-zinc-800">
            <img
              src={event.image}
              alt="event"
              className="w-full h-[220px] md:h-[420px] object-cover"
            />
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            {/* LEFT SIDE */}
            <div className="lg:col-span-2">
              {/* Title */}
              <h1 className="text-xl md:text-3xl font-semibold">
                {event.title}
              </h1>

              {/* Date */}
              <p className="text-blue-400 text-sm mt-2">{event.dateTime}</p>

              {/* About */}
              <div className="mt-6">
                <h2 className="text-lg font-semibold mb-2">About</h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>

            {/* RIGHT SIDE CARD */}
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 h-fit">
              {/* Venue */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-zinc-800 p-2 rounded-lg">📍</div>
                  <p className="text-sm font-medium">{event.venue}</p>
                </div>
                <span className="text-zinc-500">{">"}</span>
              </div>

              {/* Timing */}
              <div className="flex items-center justify-between py-4 border-b border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="bg-zinc-800 p-2 rounded-lg">📅</div>
                  <div>
                    <p className="text-sm font-medium">
                      Gates open at {event.gatesOpen}
                    </p>
                    <p className="text-xs text-zinc-400">
                      View full schedule & timeline
                    </p>
                  </div>
                </div>
                <span className="text-zinc-500">{">"}</span>
              </div>

              {/* Price + Button */}
              <div className="flex items-center justify-between mt-6">
                <p className="text-lg font-semibold">{event.price}</p>

                <button className="bg-white text-black px-5 py-2 rounded-xl font-medium hover:bg-zinc-200 transition">
                  Book Tickets
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
