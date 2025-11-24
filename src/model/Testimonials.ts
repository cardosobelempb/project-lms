import { Messages } from "@/constants/messages";
import { IdString, RatingValidator, RequiredString } from "@/validators/mongooseValidators";
import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 📝 Interface que representa um depoimento/testemunho de um aluno sobre um curso
 */
export interface ITestimonials extends Document {
  id: string;
  content: string;     // Texto do depoimento
  rating: number;      // Avaliação (ex.: 1 a 5)
  courseId: string;    // ID do curso associado
  user: string;        // ID do usuário autor do depoimento
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "testimonials"
 */
const testimonialsSchema = new Schema<ITestimonials>(
  {
    id: IdString("ID do depoimento"),

    /**
     * ✍ Conteúdo textual do depoimento
     */
    content: {
      ...RequiredString("Conteúdo do depoimento"),
      ...{
        minlength: [10, Messages.MIN_LENGTH("conteúdo", 10)],
        maxlength: [2000, Messages.MAX_LENGTH("conteúdo", 2000)],
      },
    },

    /**
     * ⭐ Avaliação do curso
     */
    rating: RatingValidator(),

    /**
     * 📚 Curso associado ao depoimento
     */
    courseId: RequiredString("ID do curso"),

    /**
     * 👤 Usuário autor do depoimento
     */
    user: RequiredString("ID do usuário"),
  },{
    timestamps: {
      createdAt: "createdOn",
      updatedAt: "modifiedOn",
    },
    versionKey: false,
    collection: "testimonials",
  }
);

/**
 * 🧠 Evita OverwriteModelError em hot reload (Next.js, NestJS)
 */
export const Testimonials: Model<ITestimonials> =
  mongoose.models.Testimonials ||
  mongoose.model<ITestimonials>("Testimonials", testimonialsSchema);
