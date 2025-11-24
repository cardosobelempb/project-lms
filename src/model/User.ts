import { UserRole } from "@/constants/enums";
import { EmailValidator, IdString, PasswordValidator, RequiredString, StringArray } from "@/validators/mongooseValidators";
import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 👤 Interface que representa um usuário na aplicação
 * - Estende Document para incluir _id, timestamps e métodos do Mongoose
 */
export interface IUser extends Document {
  id: string;              // ID externo (caso use UUID, Cognito, Firebase, etc.)
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  role: string;
  bio?: string;
  socialMedia?: string[];
  profilePicture?: string;
  designation?: string;
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "users"
 * - Define regras, validações e estrutura de dados
 * - Usa timestamps customizados (createdOn, modifiedOn)
 * - Inclui validações fortes para email, URL e phone
 */
const userSchema = new Schema<IUser>({
  id: IdString("id"),
  firstName: RequiredString("firstName"),
  lastName: RequiredString("lastName"),
  email: EmailValidator(), // ✅ email validado
  password: PasswordValidator("password"),
  phone: RequiredString("phone"),
  role: { type: String, enum: Object.values(UserRole), required: true, default: UserRole.STUDENT },
  bio: RequiredString("bio", false, 0, 500),
  socialMedia: StringArray("socialMedia"),
  profilePicture: RequiredString("profilePicture", false),
  designation: RequiredString("designation", false),
}, {
  timestamps: { createdAt: "createdOn", updatedAt: "modifiedOn" },
  versionKey: false,
  collection: "users",
});

/**
 * 🧠 Proteção contra recompilação
 * - Necessário em ambientes com hot reload (Next.js, serverless, etc.)
 */
export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);
