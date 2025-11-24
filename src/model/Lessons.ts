import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 🎓 Interface que representa uma aula (Lesson)
 * - Cada lesson pertence a um curso/módulo (em um projeto real)
 * - Armazena informações de conteúdo e controle de acesso
 */
export interface ILessons extends Document {
  id: string;
  title: string;
  description: string;
  duration: number;
  videoUrl: string;
  published: boolean;
  slug: string;
  access: string;
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "lessons"
 * - Valida duração, slug, URL, etc.
 * - Permite criar sistemas de aulas organizados e padronizados
 */
const lessonsSchema = new Schema<ILessons>(
  {
    id: {
      type: String,
      required: [true, "O ID da aula é obrigatório"],
      unique: true,
      trim: true,
    },

    title: {
      type: String,
      required: [true, "O título da aula é obrigatório"],
      minlength: [3, "O título deve conter ao menos 3 caracteres"],
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: [1000, "A descrição pode ter no máximo 1000 caracteres"],
    },

    duration: {
      type: Number,
      required: [true, "A duração do vídeo (em minutos) é obrigatória"],
      min: [1, "A duração mínima é 1 minuto"],
    },

    videoUrl: {
      type: String,
      required: [true, "A URL do vídeo é obrigatória"],
      trim: true,
      validate: {
        validator: (value: string) =>
          /^https?:\/\/.*\.(mp4|mkv|mov|avi|webm)$/i.test(value),
        message:
          "A URL do vídeo deve ser válida e apontar para um arquivo de mídia",
      },
    },

    published: {
      type: Boolean,
      default: false,
    },

    /**
     * 🔗 Slug amigável para URLs
     * - ex: "introducao-ao-javascript"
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
     * 🔐 Controle de acesso da aula
     */
    access: {
      type: String,
      enum: ["free", "premium", "private"],
      default: "free",
    },
  },
  {
    timestamps: {
      createdAt: "createdOn",
      updatedAt: "modifiedOn",
    },
    versionKey: false,
    collection: "lessons",
  }
);

/**
 * 🧠 Impede erros em ambientes com hot reload
 */
export const Lessons: Model<ILessons> =
  mongoose.models.Lessons ||
  mongoose.model<ILessons>("Lessons", lessonsSchema);
