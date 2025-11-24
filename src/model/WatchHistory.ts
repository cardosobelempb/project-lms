import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 📝 Interface que representa o histórico de visualização de aulas de um usuário
 */
export interface IWatchHistory extends Document {
  id: string;
  userId: string;     // ID do usuário
  lessonId: string;   // ID da lesson assistida
  state: string;      // Estado da aula (ex.: "not_started", "in_progress", "completed")
  lastTime: number;   // Último tempo assistido em segundos
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "watch_histories"
 */
const watchHistorySchema = new Schema<IWatchHistory>(
  {
    id: {
      type: String,
      required: [true, "O ID do histórico é obrigatório"],
      unique: true,
      trim: true,
    },

    /**
     * 👤 Usuário que assistiu a aula
     */
    userId: {
      type: String,
      required: [true, "O userId é obrigatório"],
      trim: true,
    },

    /**
     * 📘 Aula assistida
     */
    lessonId: {
      type: String,
      required: [true, "O lessonId é obrigatório"],
      trim: true,
    },

    /**
     * 🔹 Estado da aula
     */
    state: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      required: [true, "O estado da aula é obrigatório"],
      default: "not_started",
      trim: true,
    },

    /**
     * ⏱ Último tempo assistido (em segundos)
     */
    lastTime: {
      type: Number,
      default: 0,
      min: [0, "O último tempo assistido não pode ser negativo"],
    },
  },
  {
    timestamps: {
      createdAt: "createdOn",
      updatedAt: "modifiedOn",
    },
    versionKey: false,
    collection: "watch_histories",
  }
);

/**
 * 🧠 Evita OverwriteModelError em ambientes com hot reload (Next.js, NestJS)
 */
export const WatchHistory: Model<IWatchHistory> =
  mongoose.models.WatchHistory ||
  mongoose.model<IWatchHistory>("WatchHistory", watchHistorySchema);
