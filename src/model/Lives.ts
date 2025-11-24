import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 🎥 Interface que representa uma Live (aula ao vivo)
 * - Contém dados de agendamento, instrutor e vídeo
 */
export interface ILives extends Document {
  id: string;
  description: string;
  thumbnail: string;
  videoId: string;
  slug: string;
  schedule: Date; // pode ser ISO string, mas vamos validar como Date no schema
  quizId: string;
  instructorId: string;
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "lives"
 * - Valida slug, thumbnail, vídeo e horário
 * - Garante estrutura consistente para eventos ao vivo
 */
const livesSchema = new Schema<ILives>(
  {
    id: {
      type: String,
      required: [true, "O ID da live é obrigatório"],
      unique: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [1000, "A descrição pode ter no máximo 1000 caracteres"],
    },

    thumbnail: {
      type: String,
      required: [true, "A thumbnail é obrigatória"],
      trim: true,
      validate: {
        validator: (value: string) =>
          /^https?:\/\/.*\.(jpg|jpeg|png|webp)$/i.test(value),
        message: "A thumbnail deve ser uma URL válida de imagem",
      },
    },

    /**
     * 🔗 ID do vídeo (YouTube, Vimeo, etc.)
     * - Aqui não aplicamos regex porque cada plataforma possui formatos diferentes
     */
    videoId: {
      type: String,
      required: [true, "O videoId é obrigatório"],
      trim: true,
    },

    /**
     * 🔗 Slug para URL amigável
     */
    slug: {
      type: String,
      required: [true, "O slug é obrigatório"],
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (value: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value),
        message:
          "O slug deve conter apenas letras minúsculas, números e hifens",
      },
    },

    /**
     * 📅 Agendamento da live
     */
    schedule: {
      type: Date,
      required: [true, "A data da live é obrigatória"],
      validate: {
        validator: (value: Date) => value instanceof Date && !isNaN(value.getTime()),
        message: "A data de agendamento deve ser válida",
      },
    },

    /**
     * 🔗 Quiz associado à live (se houver)
     * - Pode ser vazio caso a live não tenha quiz
     */
    quizId: {
      type: String,
      trim: true,
      default: "",
    },

    /**
     * 👨‍🏫 Instrutor responsável pela live
     * - ID externo (ex: ID do usuário)
     */
    instructorId: {
      type: String,
      required: [true, "O ID do instrutor é obrigatório"],
      trim: true,
    },
  },
  {
    timestamps: {
      createdAt: "createdOn",
      updatedAt: "modifiedOn",
    },
    versionKey: false,
    collection: "lives",
  }
);

/**
 * 🧠 Evita OverwriteModelError em ambientes com hot reload (Next.js, serverless, etc.)
 */
export const Lives: Model<ILives> =
  mongoose.models.Lives || mongoose.model<ILives>("Lives", livesSchema);
