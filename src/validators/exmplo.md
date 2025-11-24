
# Como usar nos modelos

```ts
import { Schema, model } from "mongoose";
import { ITestimonials } from "../interfaces/testimonials.interface";
import { RequiredString, RatingValidator, IdString } from "../validators/mongooseValidators";

const testimonialsSchema = new Schema<ITestimonials>({
  id: IdString("id"),
  content: RequiredString("conteúdo", 10, 2000),
  rating: RatingValidator(),
  courseId: IdString("courseId"),
  user: IdString("user"),
}, {
  timestamps: { createdAt: "createdOn", updatedAt: "modifiedOn" },
  versionKey: false,
});

export const Testimonials = model<ITestimonials>("Testimonials", testimonialsSchema);

```