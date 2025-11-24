import { Modules } from "@/model/Modules";
import { User } from "@/model/User";
import { Category } from "../model/Category";
import { Course } from "../model/Course";


export async function getCourses() {
  
  const courses = await Course.find({}).populate({
    path: "category",
    model: Category
  }).populate({
    path: "instructor",
    model: User
  }).populate({
    path: "modules",
    model: Modules
  });
  return courses
}