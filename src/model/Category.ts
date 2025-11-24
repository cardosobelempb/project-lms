import { RequiredString } from "@/validators/mongooseValidators";
import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 🎯 Interface que define os dados de uma Categoria
 * - Estender Document adiciona tipagens do Mongoose (_id, timestamps, etc.)
 * - Ideal para manipulação e retorno de dados tipados
 */
export interface ICategory extends Document {
  title: string;
  description?: string;
  thumbnail: string;
}

/**
 * 🧱 Schema da coleção "categories"
 * - Define estrutura, validação e comportamentos da entidade
 * - Timestamps ativados para auditoria automática
 */
const categorySchema = new Schema<ICategory>({
  title: RequiredString("title"),
  description: RequiredString("description", true, 0, 500),
  thumbnail: RequiredString("thumbnail"),
},
  {
    timestamps: true,        // createdAt, updatedAt
    versionKey: false,       // Remove __v
    collection: "categories" // Nome explícito (boa prática p/ consistência)
  }
);

/**
 * 🧠 Boa prática: evitar recompilação em ambientes com Hot Reload (Next.js)
 * - Verifica se o modelo já existe no registro global do Mongoose
 * - Caso contrário, cria um novo modelo
 */
export const Category: Model<ICategory> =
  mongoose.models.Category ||
  mongoose.model<ICategory>("Category", categorySchema);
