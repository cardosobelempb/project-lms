import mongoose, { Document, Model, Schema, Types } from "mongoose";

import { BooleanValidator, IdString, IdsValidator, IdValidator, PriceValidator, RequiredString, StringArray, Timestamp } from "@/validators/mongooseValidators";
import { ICategory } from "./Category";

/**
 * ✅ Interface fortemente tipada representando o modelo de Curso
 */
export interface ICourse extends Document {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  modules: Types.ObjectId[];
  price: number | null;
  active: boolean;
  category: ICategory | Types.ObjectId;
  instructor: Types.ObjectId;
  testimonials: Types.ObjectId[];
  quizSet: Types.ObjectId;
  learning: string[];
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * ✅ Schema de Cursos com validação e boas práticas
 */
const courseSchema = new Schema<ICourse>(
  {
    id: IdString("id"),
    title: RequiredString("title"),
    description: RequiredString("description", false),
    thumbnail: RequiredString("thumbnail"),
    modules: IdsValidator("Module"),
    price: PriceValidator("price"),
    active: BooleanValidator("active"),
    category: IdsValidator("Category"),
    instructor: IdValidator("User"),
    testimonials: IdsValidator("Testimonials"),
    quizSet: IdValidator("QuizSet"),
    learning: StringArray("learning"),
    createdOn: Timestamp(),
    modifiedOn: Timestamp(),
  },
  {
    timestamps: { createdAt: "createdOn", updatedAt: "modifiedOn" },
    versionKey: false,
    collection: "courses",
  }
);

/**
 * ✅ Hook para atualizar o campo modifiedOn automaticamente
 */
courseSchema.pre("save", function (next) {
  this.modifiedOn = new Date();
  next();
});

/**
 * ✅ Evita erro de recompilação (Next.js, Hot Reload etc.)
 */
export const Course: Model<ICourse> =
  mongoose.models.Course || mongoose.model<ICourse>("Course", courseSchema);
