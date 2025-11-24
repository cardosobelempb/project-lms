import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 📝 Interface que representa o relatório de progresso de um aluno
 */
export interface IReports extends Document {
  id: string;
  totalCompletedLessons: string[]; // IDs das lessons concluídas
  totalCompletedModules: string[]; // IDs dos modules concluídos
  course: string; // ID do curso
  student: string; // ID do usuário
  quizAssessment: string; // ID do QuizAssessment relacionado
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "reports"
 */
const reportsSchema = new Schema<IReports>(
  {
    id: {
      type: String,
      required: [true, "O ID do relatório é obrigatório"],
      unique: true,
      trim: true,
    },

    /**
     * 🔹 Lessons concluídas
     */
    totalCompletedLessons: {
      type: [String],
      default: [],
      validate: {
        validator: (items: string[]) =>
          items.every((item) => typeof item === "string" && item.trim().length > 0),
        message: "Todos os IDs em totalCompletedLessons devem ser strings válidas",
      },
    },

    /**
     * 🔹 Modules concluídos
     */
    totalCompletedModules: {
      type: [String],
      default: [],
      validate: {
        validator: (items: string[]) =>
          items.every((item) => typeof item === "string" && item.trim().length > 0),
        message: "Todos os IDs em totalCompletedModules devem ser strings válidas",
      },
    },

    /**
     * 📚 Curso ao qual este relatório pertence
     */
    course: {
      type: String,
      required: [true, "O ID do curso é obrigatório"],
      trim: true,
    },

    /**
     * 👤 Usuário associado ao relatório
     */
    student: {
      type: String,
      required: [true, "O ID do estudante é obrigatório"],
      trim: true,
    },

    /**
     * 🧮 Avaliação de quiz vinculada
     */
    quizAssessment: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: {
      createdAt: "createdOn",
      updatedAt: "modifiedOn",
    },
    versionKey: false,
    collection: "reports",
  }
);

/**
 * 🧠 Previne OverwriteModelError em hot reload (Next.js, serverless)
 */
export const Reports: Model<IReports> =
  mongoose.models.Reports ||
  mongoose.model<IReports>("Reports", reportsSchema);
