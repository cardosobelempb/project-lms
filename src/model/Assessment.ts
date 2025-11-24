import mongoose, { Document, Model, Schema, Types } from "mongoose";

/**
 * ✅ Interface fortemente tipada representando o modelo de Avaliação (Assessment)
 */
export interface IAssessment extends Document {
  /**
   * IDs das avaliações (ou sub-avaliações) relacionadas
   */
  assessments: Types.ObjectId[];

  /**
   * Pontuação complementar (ou notas adicionais)
   */
  otherMarks?: number;

  /**
   * Datas automáticas de criação e modificação
   */
  createdOn: Date;
  modifiedOn: Date;
}

/**
 * ✅ Schema de Avaliação com validações e boas práticas
 */
const AssessmentSchema = new Schema<IAssessment>(
  {
    assessments: {
      type: [Schema.Types.ObjectId],
      ref: "Assessment", // Se for uma auto-referência (auto-relacionamento)
      required: [true, "A lista de avaliações é obrigatória"],
      validate: {
        validator: (arr: Types.ObjectId[]) => Array.isArray(arr) && arr.length > 0,
        message: "Deve haver pelo menos uma avaliação vinculada.",
      },
    },
    otherMarks: {
      type: Number,
      default: 0,
      min: [0, "A pontuação adicional não pode ser negativa"],
    },
  },
  {
    timestamps: { createdAt: "createdOn", updatedAt: "modifiedOn" },
    versionKey: false,
    collection: "assessments",
  }
);

/**
 * ✅ Hook opcional para garantir consistência nos dados
 * Exemplo: zera `otherMarks` se o campo vier indefinido
 */
AssessmentSchema.pre("save", function (next) {
  if (this.otherMarks == null) {
    this.otherMarks = 0;
  }
  next();
});

/**
 * ✅ Evita erro de recompilação (útil em ambientes como Next.js)
 */
export const Assessment: Model<IAssessment> =
  mongoose.models.Assessment ||
  mongoose.model<IAssessment>("Assessment", AssessmentSchema);
