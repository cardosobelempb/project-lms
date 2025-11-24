import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 📝 Interface que representa a avaliação de um quiz por um usuário
 * - "mark": pontuação total
 * - "noc": number of correct answers (número de acertos)
 * - "assessments": lista de respostas ou IDs de correção
 */
export interface IQuizAssessment extends Document {
  id: string;
  mark: number;
  noc: number;
  assessments: string[];
  userId: string;
  courseId: string;
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "quiz_assessments"
 * - Valida pontuação, acertos, arrays, relacionamentos
 */
const quizAssessmentSchema = new Schema<IQuizAssessment>(
  {
    id: {
      type: String,
      required: [true, "O ID da avaliação é obrigatório"],
      unique: true,
      trim: true,
    },

    /**
     * 🧮 Pontuação total obtida
     */
    mark: {
      type: Number,
      required: [true, "A pontuação (mark) é obrigatória"],
      min: [0, "A pontuação mínima é 0"],
    },

    /**
     * 🎯 Número de respostas corretas
     */
    noc: {
      type: Number,
      required: [true, "O número de acertos (noc) é obrigatório"],
      min: [0, "O número de acertos deve ser >= 0"],
    },

    /**
     * 🧩 Lista de avaliações/respostas
     * - Pode ser IDs de questões, respostas enviadas, hashes, etc.
     */
    assessments: {
      type: [String],
      default: [],
      validate: {
        validator: (items: string[]) =>
          items.every((item) => typeof item === "string" && item.trim().length > 0),
        message: "Todos os itens em assessments devem ser strings válidas",
      },
    },

    /**
     * 👤 ID do usuário avaliado
     */
    userId: {
      type: String,
      required: [true, "O userId é obrigatório"],
      trim: true,
    },

    /**
     * 📚 ID do curso ao qual o quiz está associado
     */
    courseId: {
      type: String,
      required: [true, "O courseId é obrigatório"],
      trim: true,
    },
  },
  {
    timestamps: {
      createdAt: "createdOn",
      updatedAt: "modifiedOn",
    },
    versionKey: false,
    collection: "quiz_assessments",
  }
);

/**
 * 🧠 Evita OverwriteModelError em ambientes com hot reload
 */
export const QuizAssessment: Model<IQuizAssessment> =
  mongoose.models.QuizAssessment ||
  mongoose.model<IQuizAssessment>("QuizAssessment", quizAssessmentSchema);
