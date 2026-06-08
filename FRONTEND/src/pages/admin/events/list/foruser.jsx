import React from "react";
import EventCardforuser from "../../../components/Eventscardforuser";
import EventCard from "../../../components/EventsCard";

export default function EventListforuser() {
  const events = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200&h=630&fit=crop&q=80&auto=format",
      eventDate: "Fri, 08 May",
      eventTime: "7:30 PM",
      title: "TATA IPL 2026: Delhi Capitals vs Kolkata Knight Riders",
      address: "Arun Jaitley Stadium, Delhi/NCR",
      price: "₹2200 onwards",
    },
    {
      id: 2,
      image:
        "https://www.musicplus.in/wp-content/uploads/2026/01/karan-aujla.jpg",
      eventDate: "Sun, 15 June",
      eventTime: "6:00 PM",
      title: "Music Fest 2026",
      address: "Mumbai Arena, Mumbai",
      price: "₹1500 onwards",
    },
    {
      id: 3,
      image:
        "https://www.mancity.com/meta/media/e1cfyd1x/js103640_1-f-1920x1080-c54ce51.jpg?width=976",
      eventDate: "Sat, 20 July",
      eventTime: "5:00 PM",
      title: "Football Championship Final",
      address: "Munich, Germany",
      price: "₹1800 onwards",
    },
    {
      id: 4,
      image:
        "https://media.istockphoto.com/id/2234960968/photo/overlooking-beijing-national-stadium-at-night.jpg",
      eventDate: "Sat, 20 July",
      eventTime: "5:00 PM",
      title: "Olympics",
      address: "Paris, France",
      price: "₹2800 onwards",
    },
    {
      id: 5,
      image:
        "https://www.bbc.co.uk/staticarchive/34053e5d5b0aca2e8d78ff7212029a16027e57de.jpg",
      eventDate: "Sat, 20 July",
      eventTime: "5:00 PM",
      title: "Wimbledon Championship",
      address: "London, England",
      price: "₹2500 onwards",
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a",
      eventDate: "Sat, 20 July",
      eventTime: "5:00 PM",
      title: "NBA Final",
      address: "Los Angeles, America",
      price: "₹3000 onwards",
    },
    {
      id: 7,
      image:
        "https://platform.vox.com/wp-content/uploads/sites/2/2024/06/GettyImages-2150511667.jpg?quality=90&strip=all&crop=0%2C3.3277560884923%2C100%2C93.344487823015&w=2400",
      eventDate: "Sat, 20 July",
      eventTime: "5:00 PM",
      title: "Singing Show",
      address: "Mohali, Punjab",
      price: "₹3000 onwards",
    },
    {
      id: 8,
      image:
        "https://variety.com/wp-content/uploads/2023/03/Jimmy-O-Yang.jpeg?w=1000&h=563&crop=1",
      eventDate: "Sat, 20 July",
      eventTime: "5:00 PM",
      title: "Standup Comedy Show",
      address: "Mumbai, India",
      price: "₹1000 onwards",
    },
    {
      id: 9,
      image:
        "https://img1.hotstarext.com/image/upload/f_auto/sources/r1/cms/prod/5911/1746627225911-i",
      eventDate: "Sat, 20 July",
      eventTime: "5:00 PM",
      title: "IPL Match",
      address: "Arun Jaitley Stadium, Delhi",
      price: "₹3000 onwards",
    },
  ];

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-6">All Events</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventCard key={event.id} {...event} />
        ))}
      </div>
    </div>
  );
}
