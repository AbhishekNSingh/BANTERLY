import {z} from "zod";

const email = z.string().trim().toLowerCase()
    .pipe(z.string().email("Invalid email"));

const registerSchema = z.object({
    name:z.string().trim().min(2,"Name is too short"),
    email,
    password:z.string().min(8,"Password must be atleast 8 charcaters long"),
})

const loginSchema = z.object({
    email,
    password:z.string().min(1,"Password is required")
})

export {registerSchema,loginSchema};