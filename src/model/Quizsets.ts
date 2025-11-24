import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 🧠 Interface que representa um conjunto de quizzes
 * - Um QuizSets pode agrupar vários quizzes de um curso ou módulo
 */
export interface IQuizSets extends Document {
  id: string;
  title: string;
  description: string;
  mark: number;
  slug: string;
  status: string;
  quizIds: string[];
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "quiz_sets"
 * - Focado em validação, consistência e boas práticas
 */
const quizSetsSchema = new Schema<IQuizSets>(
  {
    /**
     * 🔑 ID único do conjunto de quizzes
     */
    id: {
      type: String,
      required: [true, "O ID do QuizSets é obrigatório"],
      unique: true,
      trim: true,
    },

    /**
     * 📝 Título do conjunto
     */
    title: {
      type: String,
      required: [true, "O título é obrigatório"],
      trim: true,
      minlength: [3, "O título deve conter pelo menos 3 caracteres"],
    },

    /**
     * 📄 Descrição detalhada
     */
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [2000, "A descrição pode ter no máximo 2000 caracteres"],
    },

    /**
     * 🧮 Pontuação total do quiz set
     * - Pode ser soma de todos os quizzes
     */
    mark: {
      type: Number,
      required: [true, "A pontuação total (mark) é obrigatória"],
      min: [0, "A pontuação mínima é 0"],
    },

    /**
     * 🔗 Slug amigável para SEO
     */
    slug: {
      type: String,
      required: [true, "O slug é obrigatório"],
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (value: string) =>
          /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value),
        message:
          "O slug deve conter apenas letras minúsculas, números e hifens",
      },
    },

    /**
     * 📌 Status do conjunto (ex.: ativo, rascunho, desativado)
     */
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
      required: true,
    },

    /**
     * 🧩 Lista de quizzes que pertencem a este conjunto
     */
    quizIds: {
      type: [String],
      default: [],
      validate: {
        validator: (items: string[]) =>
          items.every((item) => typeof item === "string" && item.trim().length > 0),
        message: "Todos os quizIds devem ser strings válidas",
      },
    },
  },
  {
    timestamps: {
      createdAt: "createdOn",
      updatedAt: "modifiedOn",
    },
    versionKey: false,
    collection: "quiz_sets",
  }
);

/**
 * 🧠 Evita OverwriteModelError em ambientes com hot reload (Next.js, serverless)
 */
export const QuizSets: Model<IQuizSets> =
  mongoose.models.QuizSets ||
  mongoose.model<IQuizSets>("QuizSets", quizSetsSchema);
