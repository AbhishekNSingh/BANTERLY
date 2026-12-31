import { updateUser, findUsers } from "../services/user.service.js";
import ApiError from "../utils/ApiError.js";

export const updateProfile = async (req, res) => {
  const { user } = await updateUser(req.userId, req.body);

  return res.status(200).json({
    success: true,
    user,
  });
};

export const searchUsers = async (req, res) => {
  const q = req.query.q?.trim();

  if (!q) {
    throw new ApiError(400, "No query found");
  }

  const users = await findUsers(q, req.userId);

  return res.status(200).json({
    success: true,
    users: users,
  });
};
