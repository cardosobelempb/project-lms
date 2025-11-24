// src/validators/mongooseValidators.ts

import { Schema, SchemaTypeOptions, Types } from "mongoose";

import { Messages } from "../constants/messages";

/**
 * String obrigatória
 * Validador reutilizável para strings
 * @param field Nome do campo para mensagens de erro
 * @param min Tamanho mínimo da string
 * @param max Tamanho máximo da string
 * @param required Indica se o campo é obrigatório (default: true)
 */
export const RequiredString = (
  field: string,
  required = true,
  min?: number,
  max?: number
): SchemaTypeOptions<string> => {
  const validator: SchemaTypeOptions<string> = {
    type: String,
    required: required ? [true, Messages.REQUIRED_FIELD(field)] : false,
    trim: true,
  };

  if (min !== undefined) validator.minlength = [min, Messages.MIN_LENGTH(field, min)];
  if (max !== undefined) validator.maxlength = [max, Messages.MAX_LENGTH(field, max)];

  return validator;
};

/**
 * ID de referência (string)
 */
export const IdString = (field: string): SchemaTypeOptions<string> => ({
  type: String,
  required: [true, Messages.REQUIRED_FIELD(field)],
  trim: true,
});

/**
 * Arrays de strings
 */
export const StringArray = (field: string): SchemaTypeOptions<string[]> => ({
  type: [String],
  default: [],
  validate: {
    validator: (items: string[]) => items.every(item => typeof item === "string" && item.trim().length > 0),
    message: Messages.INVALID_ARRAY(field),
  },
});

/**
 * Rating reutilizável (1 a 5 por padrão)
 */
export const RatingValidator = (min = 1, max = 5): SchemaTypeOptions<number> => ({
  type: Number,
  required: [true, Messages.REQUIRED_FIELD("rating")],
  min: [min, Messages.INVALID_RATING(min, max)],
  max: [max, Messages.INVALID_RATING(min, max)],
});

/**
 * Mark (pontuação numérica)
 */
export const MarkValidator = (min = 0, max = 100): SchemaTypeOptions<number> => ({
  type: Number,
  required: [true, Messages.REQUIRED_FIELD("mark")],
  min: [min, `O valor deve estar entre ${min} e ${max}`],
  max: [max, `O valor deve estar entre ${min} e ${max}`],
});

/**
 * Estado com enum de valores válidos
 */
export const StateValidator = (field: string, states: string[], defaultState?: string): SchemaTypeOptions<string> => ({
  type: String,
  enum: states,
  required: [true, Messages.REQUIRED_FIELD(field)],
  trim: true,
  default: defaultState ?? states[0],
});

/**
 * Slug (string)
 */
export const SlugValidator = (field: string): SchemaTypeOptions<string> => ({
  type: String,
  required: [true, Messages.REQUIRED_FIELD(field)],
  trim: true,
  lowercase: true,
});

// Price (number >= 0), compatível com null se necessário
export const PriceValidator = (field = "price", required = true): SchemaTypeOptions<number | null> => ({
  type: Number,
  required: required ? [true, Messages.REQUIRED_FIELD(field)] : false,
  min: [0, Messages.INVALID_PRICE],
  default: required ? undefined : null, // evita conflito com null
});

// Boolean (true/false)
export const BooleanValidator = (field: string, defaultValue: boolean = false): SchemaTypeOptions<boolean> => ({
  type: Boolean,
  required: [true, Messages.REQUIRED_FIELD(field)],
  default: defaultValue,
});

// Data padrão (timestamps) reutilizável
export const Timestamp = (): SchemaTypeOptions<Date> => ({
  type: Date,
  default: Date.now,
});

// Password Validator
export const PasswordValidator = (
  field = "password",
  minLength = 8,
  maxLength = 128,
  requireComplexity = true
): SchemaTypeOptions<string> => {
  const validator: SchemaTypeOptions<string> = {
    type: String,
    required: [true, Messages.REQUIRED_FIELD(field)],
    trim: true,
    minlength: [minLength, Messages.MIN_LENGTH(field, minLength)],
    maxlength: [maxLength, Messages.MAX_LENGTH(field, maxLength)],
  };

  // Regex de complexidade: ao menos uma letra maiúscula, uma minúscula, um número e um símbolo
  if (requireComplexity) {
    validator.validate = {
      validator: (value: string) =>
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/.test(value),
      message: `${field} deve conter ao menos uma letra maiúscula, uma minúscula, um número e um símbolo`,
    };
  }

  return validator;
};

// Email Validator
export const EmailValidator = (
  field = "email",
  required = true,
  maxLength = 254
): SchemaTypeOptions<string> => ({
  type: String,
  required: required ? [true, Messages.REQUIRED_FIELD(field)] : false,
  trim: true,
  lowercase: true, // emails geralmente armazenados em minúsculo
  maxlength: [maxLength, Messages.MAX_LENGTH(field, maxLength)],
  match: [/^\S+@\S+\.\S+$/, Messages.INVALID_EMAIL(field)], // regex simples de validação
});

export const IdsValidator = (ref: string):SchemaTypeOptions<Types.ObjectId[]> => ({
  type: [{ type: Schema.Types.ObjectId, ref }],
  default: [], // array vazio como padrão
});

export const IdValidator = (ref: string):SchemaTypeOptions<Types.ObjectId> => ({
  type: Schema.Types.ObjectId, ref
});