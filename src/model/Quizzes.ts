import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 🧠 Interface que representa um Quiz individual
 * - Contém pergunta, opções, explicações e pontuação
 */
export interface IQuizzes extends Document {
  id: string;
  question: string;
  description: string;
  options: string[];
  slug: string;
  explanations: string;
  mark: number;
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "quizzes"
 * - Inclui validações para questão, opções, slug e pontuação
 */
const quizzesSchema = new Schema<IQuizzes>(
  {
    /**
     * 🔑 ID único do quiz
     */
    id: {
      type: String,
      required: [true, "O ID do quiz é obrigatório"],
      unique: true,
      trim: true,
    },

    /**
     * ❓ Pergunta principal do quiz
     */
    question: {
      type: String,
      required: [true, "A pergunta é obrigatória"],
      minlength: [5, "A pergunta deve ter no mínimo 5 caracteres"],
      trim: true,
    },

    /**
     * 📌 Descrição / contexto adicional da pergunta
     */
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [2000, "A descrição pode ter no máximo 2000 caracteres"],
    },

    /**
     * 🟦 Opções de resposta (ex.: A, B, C, D)
     */
    options: {
      type: [String],
      required: [true, "As opções são obrigatórias"],
      validate: {
        validator: (items: string[]) =>
          Array.isArray(items) &&
          items.length >= 2 &&
          items.every(
            (item) =>
              typeof item === "string" && item.trim().length > 0
          ),
        message:
          "O quiz deve conter ao menos 2 opções válidas e não vazias",
      },
      default: [],
    },

    /**
     * 🔗 Slug amigável para indexação e URLs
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
        message: "Slug inválido. Use apenas letras minúsculas, números e hifens.",
      },
    },

    /**
     * 📘 Explicações / justificativas para a resposta correta
     */
    explanations: {
      type: String,
      trim: true,
      default: "",
      maxlength: [3000, "A explicação pode ter no máximo 3000 caracteres"],
    },

    /**
     * 🧮 Pontuação atribuída ao quiz
     */
    mark: {
      type: Number,
      required: [true, "A pontuação (mark) é obrigatória"],
      min: [0, "A pontuação mínima é 0"],
    },
  },
  {
    timestamps: {
      createdAt: "createdOn",
      updatedAt: "modifiedOn",
    },
    versionKey: false,
    collection: "quizzes",
  }
);

/**
 * 🧠 Evita OverwriteModelError em ambientes com hot reload (ex.: Next.js)
 */
export const Quizzes: Model<IQuizzes> =
  mongoose.models.Quizzes ||
  mongoose.model<IQuizzes>("Quizzes", quizzesSchema);
