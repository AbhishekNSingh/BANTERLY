import { updateUser } from "../services/user.service.js";

export const updateProfile = async (req, res) => {
  const { user } = await updateUser(req.userId, req.body);

  return res.status(200).json({
    success: true,
    user,
  });
};
