const Event = require("../model/eventsModel");


const createEvents = async (req, res) => {
    try {
        const { title, description, isTrending, status, address, price, eventDate, eventTime } = req.body;

        if (!title) {
            return res.status(400).json({ status: false, message: "title is mandatory" });
        }

        if (!req.file) {
            return res.status(400).json({ status: false, message: "photo is mandatory" });
        }

        const photo =
            req.file.filename

        // const photo = {
        //     filename: req.file.filename,
        // }

        if (!status) {
            return res.status(400).json({ status: false, message: "status is mandatory" });
        }

        if (!address) {
            return res.status(400).json({ status: false, message: "address is mandatory" });
        }

        if (!price) {
            return res.status(400).json({ status: false, message: "price is mandatory" });
        }

        if (!eventDate) {
            return res.status(400).json({ status: false, message: "event date is mandatory" });
        }

        if (!eventTime) {
            return res.status(400).json({ status: false, message: "event time is mandatory" });
        }

        const newEvents = await new Event({
            title,
            description,
            photo,
            isTrending,
            status,
            address,
            price,
            eventDate,
            eventTime
        });

        const savedaddressvents = await newEvents.save();

        return res.status(201).json({
            status: true,
            message: "event Registered",
            data: savedaddressvents
        });

    }
    catch (err) {
        console.log(err)
        res.status(404).json({
            status: false,
            message: "something went wrong"
        })

    }
};



// const listEventsForAdmin = async (req, res) => {
//     try {
//         const { filter } = req.query;

//         const presentDate = new Date();

//         let query = {};

//         if (filter === "upcoming") {
//             query.eventDate = { $gte: presentDate };
//         } else if (filter === "expired") {
//             query.eventDate = { $lt: presentDate };
//         }

//         const page = Number(req.query.page) || 1;
//         const limit = Number(req.query.limit) || 10;

//         const skip = (page - 1) * limit;

//         const totalRecords = await Event.countDocuments(query);

//         const events = await Event.find(query)
//             .sort({ eventDate: 1 })
//             .skip(skip)
//             .limit(limit);

//         return res.status(200).json({
//             status: true,
//             message: "Events fetched successfully",
//             data: events,
//             page,
//             limit,
//             totalPages: Math.ceil(totalRecords / limit),
//             totalRecords
//         });

//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({
//             status: false,
//             message: "Something went wrong"
//         });
//     }
// };



const listEventsForAdmin = async (req, res) => {
  try {
    const {
      filter,
      search = "",
      subFilter = "all",
      fromDate,
      toDate,
    } = req.query;

    const presentDate = new Date();

    let query = {};

    // UPCOMING / EXPIRED
    if (filter === "upcoming") {
      query.eventDate = { $gte: presentDate };
    }

    if (filter === "expired") {
      query.eventDate = { $lt: presentDate };
    }

    // SEARCH
    if (search.trim() !== "") {
      query.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          address: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // SUB FILTERS
    if (subFilter === "active") {
      query.status = "active";
    }

    if (subFilter === "inactive") {
      query.status = "inactive";
    }

    if (subFilter === "trending") {
      query.isTrending = true;
    }

    // DATE RANGE
    if (fromDate || toDate) {
      query.eventDate = {};

      if (fromDate) {
        query.eventDate.$gte = new Date(fromDate);
      }

      if (toDate) {
        query.eventDate.$lte = new Date(toDate + "T23:59:59");
      }
    }

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 9;

    const skip = (page - 1) * limit;

    const totalRecords = await Event.countDocuments(query);

    const events = await Event.find(query)
      .sort({ eventDate: 1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json({
      status: true,
      data: events,
      totalRecords,
      totalPages: Math.ceil(totalRecords / limit),
      currentPage: page,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong",
    });
  }
};


const getUpcomingEventsForUsers = async (req, res) => {
    try {
        const today = new Date();

        const events = await Event.find({
            eventDate: { $gte: today }
        })
            .sort({ eventDate: 1 });

        return res.status(200).json({
            status: true,
            message: "upcoming events fetched successfully",
            data: events
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            status: false,
            message: "Something went wrong"
        });
    }
};
const getEventsDetailsById = async (req, res) => {
    try {
        const eventId = req.params?.eventId;
        if (!eventId) {
            return res.status(400).json({
                status: false,
                message: "eventId is required"
            });
        }
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(400).json({
                status: false,
                message: "cannot findd event"

            });
        }
        res.status(200).json({ status: true, message: "events details fetched successfully", event });

    } catch (err) {
        console.log(err);
        res.status(404).json({
            status: false,
            message: "something went wrong"
        })

    }

}
const editEventsById = async (req, res) => {
    try {
        const eventId = req.params?.eventId;

        if (!eventId) {
            return res.status(400).json({
                status: false,
                message: "eventId is required"
            });
        }

        const {
            title,
            description,
            isTrending,
            address,
            price,
            eventDate,
            eventTime,
            status
        } = req.body;

        let data = {};


        const isValidString = (val) =>
            typeof val === "string" && val.trim() !== "";
        if (isValidString(title)) data.title = title.trim();
        if (isValidString(description)) data.description = description.trim();
        if (isValidString(address)) data.address = address.trim();
        if (isValidString(status)) data.status = status.trim();


        if (isTrending !== undefined) {
            data.isTrending = isTrending === "true" || isTrending === true;
        }

        if (price !== undefined && price !== "") {
            data.price = Number(price);
        }


        if (eventDate) data.eventDate = eventDate;
        if (eventTime) data.eventTime = eventTime;

        if (req.file) {
            data.photo =
                req.file.filename
        }

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                status: false,
                message: "At least one field is required to update"
            });
        }

        const updatedEvent = await Event.findByIdAndUpdate(
            eventId,
            { $set: data },
            { new: true, runValidators: true }
        );

        if (!updatedEvent) {
            return res.status(404).json({
                status: false,
                message: "Event not found"
            });
        }

        return res.status(200).json({
            status: true,
            message: "Event updated successfully",
            data: updatedEvent
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: false,
            message: "Server error"
        });
    }
};

const updateEventStatusById = async (req, res) => {
    try {
        const eventId = req.params?.eventId;
        const { status } = req.body;

        if (!status || status.trim() === "") {
            return res.status(400).json({
                status: false,
                message: "status is required.",
            });
        }
        const allowedStatus = ["active", "inactive"];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                status: false,
                message: "Status must be either 'active' or 'inactive'",
            });
        }
        const eventData = await Event.findByIdAndUpdate(
            eventId,
            { status },
            { returnDocument: 'after', runValidators: true }
        );

        if (!eventData) {
            return res.status(404).json({ status: false, message: "User not found" });
        }

        return res.status(200).json({
            status: true,
            message: "Status updated successfully",
            event: eventData,
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ status: false, message: "Something went wrong" });
    }
}

const deleteEventById = async (req, res) => {
  try {
    const { eventId } = req.body;

    if (!eventId) {
      return res.status(400).json({
        status: false,
        message: "eventId is required",
      });
    }

    const deletedEvent = await Event.findByIdAndDelete(eventId);

    if (!deletedEvent) {
      return res.status(404).json({
        status: false,
        message: "Event not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Event deleted successfully",
      data: deletedEvent,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong",
    });
  }
};
module.exports = {
  createEvents,
  getEventsDetailsById,
  editEventsById,
  updateEventStatusById,
  getUpcomingEventsForUsers,
  listEventsForAdmin,
  deleteEventById,
};