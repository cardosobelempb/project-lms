import { RequiredString } from "@/validators/mongooseValidators";
import mongoose, { Document, Model, Schema } from "mongoose";


/**
 * ✅ Interface fortemente tipada representando o modelo de Curso
 */
export interface ICertificate extends Document {
  userId: string;
  courseId: string;
  enrollmentId: string;
  certificateLink: string;
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * ✅ Schema de Cursos com validação e boas práticas
 */
const CertificateSchema = new Schema<ICertificate>(
  {
    userId: RequiredString("id"),
    courseId: RequiredString("ID do curso"),
    enrollmentId: RequiredString("ID da matrícula"),
    certificateLink: RequiredString("Link do certificado"),
    createdOn: {
      type: Date,
      default: Date.now,
    },
    modifiedOn: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: { createdAt: "createdOn", updatedAt: "modifiedOn" },
    versionKey: false,
    collection: "certificates",
  }
);

/**
 * ✅ Hook para atualizar o campo modifiedOn automaticamente
 */
CertificateSchema.pre("save", function (next) {
  this.modifiedOn = new Date();
  next();
});

/**
 * ✅ Evita erro de recompilação (Next.js, Hot Reload etc.)
 */
export const Certificate: Model<ICertificate> =
  mongoose.models.Certificate || mongoose.model<ICertificate>("Certificate", CertificateSchema);
