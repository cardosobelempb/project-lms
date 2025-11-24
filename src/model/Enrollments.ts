import mongoose, { Document, Model, Schema } from "mongoose";

/**
 * 📘 Interface que representa uma matrícula (Enrollment)
 * - Relaciona um estudante a um curso
 * - Possui datas importantes para trilha de aprendizado
 */
export interface IEnrollments extends Document {
  id: string;
  enrollmenDate: Date;
  status: string;
  completionDate: Date;
  method: string;
  course: number;
  student: number;
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * 🧱 Schema da coleção "enrollments"
 * - Define estrutura, relacionamentos e validações da matrícula
 */
const enrollmentsSchema = new Schema<IEnrollments>(
  {
    id: {
      type: String,
      required: [true, "O ID da matrícula é obrigatório"],
      unique: true,
      trim: true,
    },

    enrollmenDate: {
      type: Date,
      required: [true, "A data de matrícula é obrigatória"],
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["pending", "active", "completed", "cancelled"],
      required: [true, "O status da matrícula é obrigatório"],
      default: "pending",
    },

    completionDate: {
      type: Date,
      default: null,
      validate: {
        validator: function (value: Date) {
          if (!value) return true;
          return value >= this.enrollmenDate;
        },
        message: "A data de conclusão não pode ser anterior à matrícula",
      },
    },

    method: {
      type: String,
      enum: ["online", "presential", "hybrid"],
      required: [true, "O método de aprendizado é obrigatório"],
      default: "online",
    },

    /**
     * 🔗 Relacionamento com Curso (caso use ID numérico externo)
     */
    course: {
      type: Number,
      required: [true, "O ID do curso é obrigatório"],
    },

    /**
     * 🔗 Relacionamento com Estudante (ID numérico externo)
     */
    student: {
      type: Number,
      required: [true, "O ID do estudante é obrigatório"],
    },
  },
  {
    timestamps: {
      createdAt: "createdOn",
      updatedAt: "modifiedOn",
    },
    versionKey: false,
    collection: "enrollments",
  }
);

/**
 * 🧠 Evita OverwriteModelError em ambientes com hot reload
 */
export const Enrollments: Model<IEnrollments> =
  mongoose.models.Enrollments ||
  mongoose.model<IEnrollments>("Enrollments", enrollmentsSchema);
