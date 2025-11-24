// src/constants/messages.ts
export const Messages = {
  REQUIRED_FIELD: (field: string) => `O campo ${field} é obrigatório`,
  MIN_LENGTH: (field: string, min: number) => `O campo ${field} deve ter no mínimo ${min} caracteres`,
  MAX_LENGTH: (field: string, max: number) => `O campo ${field} deve ter no máximo ${max} caracteres`,
  INVALID_RATING: (min = 1, max = 5) => `O valor deve estar entre ${min} e ${max}`,
  INVALID_ARRAY: (field: string) => `O campo ${field} deve ser um array de strings válido`,
  INVALID_STATE: (field: string, states: string[]) => `O campo ${field} deve ser um dos seguintes valores: ${states.join(", ")}`,
   INVALID_PRICE: "O valor do preço deve ser um número maior ou igual a zero",
  INVALID_BOOLEAN: (field: string) => `O campo ${field} deve ser verdadeiro ou falso`,
  INVALID_EMAIL: (field: string) => `${field} deve ser um email válido`,
};
