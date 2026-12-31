import userModel from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";

export const updateUser = async (userId, data) => {
  const user = await userModel.findByIdAndUpdate(userId, data, {
    new: true,
    runValidators: true,
  });
  if (!user) {
    throw new ApiError(404, "user not found");
  }

  return { user };
};

export const findUsers = async (query, userId) => {
  const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const users = await userModel
    .find({
      _id: { $ne: userId },

      $or: [
        {
          name: { $regex: safeQuery, $options: "i" },
        },
        {
          email: { $regex: safeQuery, $options: "i" },
        },
      ],
    })

    .select("name email avatarUrl")
    .limit(10);
  return users;
};
