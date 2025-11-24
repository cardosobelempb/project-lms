import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 📘 Interface que representa um módulo de curso
 * - Ex.: Módulo 1: Introdução ao React
 * - Contém um conjunto de aulas (lessonIds)
 */
export interface IModules extends Document {
  id: string;
  title: string;
  description: string;
  status: string;
  slug: string;
  course: string;
  lessonIds: string[];
  duration: number;
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "modules"
 * - Valida slug, status, relacionamentos e duração
 */
const modulesSchema = new Schema<IModules>(
  {
    id: {
      type: String,
      required: [true, "O ID do módulo é obrigatório"],
      unique: true,
      trim: true,
    },

    title: {
      type: String,
      required: [true, "O título do módulo é obrigatório"],
      minlength: [3, "O título deve conter ao menos 3 caracteres"],
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [2000, "A descrição pode ter no máximo 2000 caracteres"],
    },

    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
      required: [true, "O status do módulo é obrigatório"],
    },

    /**
     * 🔗 Slug amigável e indexável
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
     * 🔗 ID do curso ao qual o módulo pertence
     * - Aqui está como string, pois segue seu padrão atual
     */
    course: {
      type: String,
      required: [true, "O ID do curso é obrigatório"],
      trim: true,
    },

    /**
     * 🔗 Lista de aulas pertencentes ao módulo
     */
    lessonIds: {
      type: [String],
      default: [],
      validate: {
        validator: (lessons: string[]) =>
          lessons.every((id) => typeof id === "string" && id.trim().length > 0),
        message: "Todos os lessonIds devem ser strings válidas",
      },
    },

    /**
     * ⏱️ Duração total do módulo (em minutos)
     * - Pode ser calculado automaticamente a partir das lessons
     */
    duration: {
      type: Number,
      min: [0, "A duração mínima é 0"],
      default: 0,
    },
  },
  {
    timestamps: {
      createdAt: "createdOn",
      updatedAt: "modifiedOn",
    },
    versionKey: false,
    collection: "modules",
  }
);

/**
 * 🧠 Evita OverwriteModelError em ambientes com hot reload (Next.js, serverless)
 */
export const Modules: Model<IModules> =
  mongoose.models.Modules ||
  mongoose.model<IModules>("Modules", modulesSchema);
