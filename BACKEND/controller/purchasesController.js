const Purchase = require("../model/purchasesModel")

const purchaseEvents = async (req, res) => {
    try {
        const { eventId, userId, title, eventPrice, eventDate, eventTime } = req.body;

        if (!eventId) {
            return res.status(400).json({
                status: false,
                message: "Event Id is required!"
            });
        }
        if (!userId) {
            return res.status(400).json({
                status: false,
                message: "userId is required!"
            });
        }
        if (!title) {
            return res.status(400).json({
                status: false,
                message: "Event Title is required!"
            });
        }
        if (!eventPrice) {
            return res.status(400).json({
                status: false,
                message: "Event Price is required!"
            });
        }
        if (!eventDate) {
            return res.status(400).json({
                status: false,
                message: "Event Datee is required!"
            });
        }
        if (!eventTime) {
            return res.status(400).json({
                status: false,
                message: "Event Time is required!"
            });
        }
        const existingPurchase = await Purchase.findOne({ userId, eventId });

        if (existingPurchase) {
            return res.status(400).json({
                status: false,
                message: "You have already purchased this event"
            });
        }

        const purchase = new Purchase({
            eventId,
            userId,
            title,
            eventPrice,
            eventDate,
            eventTime
        });

        const savedPurchase = await purchase.save();

        if (!savedPurchase) {
            res.status(400).json({
                status: false,
                message: "something went wrong"
            })

        }
        res.status(200).json({
            status: true,
            message:"purchase successfull",
            data: savedPurchase
        }

        )
    }
    catch (err) {
        console.log(err);
        res.status(400).json({
            status: false,
            message: "something went wrong"
        })

    }

}

// const purchasedEventsListForAdmin = async (req, res) => {

//     try {
//         const purchasedData = await (Purchase.find({}));
//         if (!purchasedData) {
//             res.status(404).json({
//                 status: false,
//                 message: "Unknown error"
//             });
//         }

//         // paging
//         const page = req.query?.page;
//         const limit = req.query?.limit;
//         const startIndex = (page - 1) * limit;
//         const endIndex = page * limit;
//         const finalPurchasedData = purchasedData.slice(startIndex, endIndex);
//         return res.status(200).json({
//             status:true,
//             message: "User fetched successfully.",
//             data: finalPurchasedData
//         });

//     }
//     catch (err) {
//         console.log(err);
//         res.status(400).json({
//             status: false,
//             message: "something went wrong"
//         })

//     }
// }


// const purchasedEventsListForAdmin = async (req, res) => {
//     try {
//         const page = Number(req.query.page) || 1;
//         const limit = Number(req.query.limit) || 10;

//         const skip = (page - 1) * limit;

//         const totalRecords = await Purchase.countDocuments({});

//         const purchasedData = await Purchase.find({})
//             .skip(skip)
//             .limit(limit);

//         return res.status(200).json({
//             status: true,
//             message: "Data fetched successfully",
//             data: purchasedData,
//             page,
//             limit,
//             totalPages: Math.ceil(totalRecords / limit),
//             totalRecords
//         });

//     } catch (err) {
//         console.log(err);
//         res.status(500).json({
//             status: false,
//             message: "something went wrong"
//         });
//     }
// };

const purchasedEventsListForAdmin = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const totalRecords = await Purchase.countDocuments({});

    const purchasedData = await Purchase.find({})
      .populate("userId", "firstName lastName email")
      .populate("eventId", "title eventDate eventTime eventPrice")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      message: "Data fetched successfully",
      data: purchasedData,
      page,
      limit,
      totalPages: Math.ceil(totalRecords / limit),
      totalRecords,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      status: false,
      message: "something went wrong",
    });
  }
};

module.exports = { purchasedEventsListForAdmin };

// const purchasedEventsByUserId = async (req, res) => {
//     try {
//         const userId = req.params?.userId;

//         if (!userId) {
//             return res.status(400).json({
//                 status: false,
//                 message: "userId is required"
//             });
//         }

//         const purchase = await Purchase.find({ userId });
//         if (purchase.length === 0) {
//             return res.status(404).json({
//                 status: false,
//                 message: "No purchases found for this userId"
//             });
//         }

//         if (!purchase) {
//             return res.status(404).json({
//                 status: false,
//                 message: "purchase not found"
//             });
//         }

//         return res.status(200).json({
//             status: true,
//             message:"purchased events fetched succesfully",
//             data: purchase
//         });

//     } catch (err) {
//         console.log(err);
//         return res.status(500).json({
//             status: false,
//             message: "something went wrong"
//         });
//     }
// };


const purchasedEventsByUserId = async (req, res) => {
  try {
    const userId = req.params?.userId;

    if (!userId) {
      return res.status(400).json({
        status: false,    
        message: "userId is required",
      });
    }

    const purchase = await Purchase.find({ userId }).populate("eventId"); // populate event details

    if (purchase.length === 0) {
      return res.status(404).json({
        status: false,    
        message: "No purchases found ",
      });
    }

    return res.status(200).json({
      status: true,
      message: "purchased events fetched successfully",
      data: purchase,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      status: false,
      message: "something went wrong",
    });
  }
};

module.exports = { purchaseEvents, purchasedEventsByUserId, purchasedEventsListForAdmin };

