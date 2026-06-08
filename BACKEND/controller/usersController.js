const User = require("../model/usersModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password, phoneNumber, role, status } =
      req.body;
    if (!email) {
      return res.status(400).json({
        status: false,
        message: "Email is required!",
      });
    }

    if (!password) {
      return res.status(400).json({
        status: false,
        message: "Password is required!",
      });
    }

    if (!phoneNumber) {
      return res.status(400).json({
        status: false,
        message: "Phone number is required!",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        status: false,
        message: "User already exists",
      });
    }

    const existingUserWithNumber = await User.findOne({ phoneNumber });
    if (existingUserWithNumber) {
      return res.status(400).json({
        status: false,
        message: "server error",
      });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = new User({
      firstName,
      lastName,
      email,
      password: passwordHash,
      phoneNumber,
      role,
      status,
    });

    const savedUser = await newUser.save();

    // res.status(201).json({
    //     status: true,
    //     message: "User registered successfully",
    //     data: savedUser
    // });
    const token = jwt.sign(
      { id: savedUser._id, role: savedUser.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );

    res.status(201).json({
      status: true,
      message: "User registered successfully",
      data: {
        ...savedUser._doc,
        token,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// const userLogin = async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         if (!email) {
//             return res.status(400).json({
//                 status: false,
//                 message: "Email is required!"
//             });
//         }

//         if (!password) {
//             return res.status(400).json({
//                 message: "Password is required!"
//             });
//         }

//         const userData = await (User.findOne({ email: email }));

//         if (!userData) {
//             return res.status(400).json({
//                 message: "user doesnt exist!"
//             });

//         }
//         const isPasswordValid = await bcrypt.compare(password, userData.password);
//         if (!isPasswordValid) {
//             return res.status(400).json({
//                 message: "Password is incorrect!"
//             });
//         } else {

//             res.status(200).json(
//                 {
//                     data: userData
//                 });
//         }
//     }
//     catch (err) {
//         console.log(err);
//         res.status(404).send("something went wrong");

//     }

// }

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userData = await User.findOne({ email });

    if (!userData) {
      return res
        .status(400)
        .json({ status: false, message: "user doesnt exist!" });
    }

    const isPasswordValid = await bcrypt.compare(password, userData.password);

    if (!isPasswordValid) {
      return res
        .status(400)
        .json({ status: false, message: "Password is incorrect!" });
    }

    const token = jwt.sign(
      { id: userData._id, role: userData.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );

    res.status(200).json({
      status: true,
      message: "user loggined successfully",
      data: {
        ...userData._doc,
        token,
      },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: false, message: "something went wrong" });
  }
};




// const userList = async (req, res) => {
//   try {
//     const page = Number(req.query.page) || 1;
//     const limit = Number(req.query.limit) || 10;

//     // IMPORTANT
//     const status = req.query.status || "active";

//     const skip = (page - 1) * limit;

//     // FILTER QUERY
//     let query = {};

//     if (status !== "all") {
//       query.status = status;
//     }

//     // TOTAL FILTERED RECORDS
//     const totalRecords = await User.countDocuments(query);

//     // FILTERED + PAGINATED USERS
//     const users = await User.find(query).skip(skip).limit(limit);

//     return res.status(200).json({
//       status: true,
//       message: "User fetched successfully.",
//       data: users,
//       page,
//       limit,
//       totalPages: Math.ceil(totalRecords / limit),
//       totalRecords,
//     });
//   } catch (err) {
//     console.log(err);

//     return res.status(500).json({
//       status: false,
//       message: "Something went wrong.",
//     });
//   }
// };


const userList = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;


    const status = req.query.status || "active";

  
    const search = req.query.search || "";

    const skip = (page - 1) * limit;

 
    let query = {};

 
    if (status !== "all") {
      query.status = status;
    }

  
    if (search.trim() !== "") {
      query.$or = [
        {
          firstName: {
            $regex: search,
            $options: "i",
          },
        },
        {
          lastName: {
            $regex: search,
            $options: "i",
          },
        },
        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }


    const totalRecords = await User.countDocuments(query);

    
    const users = await User.find(query).skip(skip).limit(limit);

    return res.status(200).json({
      status: true,
      message: "User fetched successfully.",
      data: users,
      page,
      limit,
      totalPages: Math.ceil(totalRecords / limit),
      totalRecords,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      status: false,
      message: "Something went wrong.",
    });
  }
};


const getUserById = async (req, res) => {
  try {
    const userId = req.params?.userId;

    if (!userId) {
      return res.status(400).json({
        status: false,
        message: "User id is required!",
      });
    }
    if (req.user.id !== userId && req.user.role !== "admin") {
      return res.status(403).json({
        status: false,
        message: "You can only get your own profile unless you are admin",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found!",
      });
    }

    res.status(200).json({ status: true, message: "user found", user });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      status: false,
      message: "something went wrong",
    });
  }
};

const userEditDetails = async (req, res) => {
  try {
    const userId = req.params?.userId;
    const { firstName, lastName, password, phoneNumber,status } = req.body;

    if (!userId) {
      return res.status(400).json({
        status: false,
        message: "userId is required.",
      });
    }
    if (req.user.id !== userId && req.user.role !== "admin") {
      return res.status(403).json({
        status: false,
        message: "You can only edit your own profile unless you are admin",
      });
    }
    let data = {};
    if (firstName && firstName.trim() !== "") {
      data.firstName = firstName;
    }

    if (lastName && lastName.trim() !== "") {
      data.lastName = lastName;
    }

    if (phoneNumber && String(phoneNumber).trim() !== "") {
      data.phoneNumber = phoneNumber;
    }

    if (password !== undefined) {
      if (password.trim() === "") {
        return res.status(400).json({
          status: false,
          message: "Password cannot be empty",
        });
      }


      const hashedPassword = await bcrypt.hash(password, 10);
      data.password = hashedPassword;
    }
    if (status !== undefined) {
      const allowedStatus = ["active", "inactive"];

      if (!allowedStatus.includes(status)) {
        return res.status(400).json({
          status: false,
          message: "Invalid status value. Allowed values: active, inactive",
        });
      }

      data.status = status;
    }
    if (Object.keys(data).length === 0) {
      return res.status(400).json({
        status: false,
        message: "At least one field is required to update.",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(userId, data, {
      new: true,
    });

    if (!updatedUser) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      status: false,
      message: "Something went wrong",
    });
  }
};

const userEditStatus = async (req, res) => {
  try {
    const userId = req.params?.userId;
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
    const userData = await User.findByIdAndUpdate(
      userId,
      { status },
      { new: true, runValidators: true },
    );

    if (!userData) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Status updated successfully",
      user: userData,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      status: false,
      message: "Something went wrong",
    });
  }
};


const deleteUser = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        status: false,
        message: "userId is required",
      });
    }

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "User deleted successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      status: false,
      message: "Something went wrong",
    });
  }
};



module.exports = {
  registerUser,
  getUserById,
  userLogin,
  userList,
  userEditDetails,
  userEditStatus,
  deleteUser,
};

