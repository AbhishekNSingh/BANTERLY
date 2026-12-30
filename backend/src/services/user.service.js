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
