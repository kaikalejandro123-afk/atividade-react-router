
import { z } from 'zod';

export const produtoSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(3, 'O nome deve ter pelo menos 3 caracteres')
    .max(100, 'O nome deve ter no máximo 100 caracteres'),

  categoria: z
    .string()
    .trim()
    .min(1, 'A categoria é obrigatória')
    .max(100, 'A categoria deve ter no máximo 100 caracteres'),

  preco: z.preprocess(
    (valor) => valor === '' || valor === null ? undefined : valor,
    z.coerce
      .number({
        error: 'Informe um preço válido'
      })
      .positive('O preço deve ser maior que zero')
  ),

  quantidade: z.preprocess(
    (valor) => valor === '' || valor === null ? undefined : valor,
    z.coerce
      .number({
        error: 'Informe uma quantidade válida'
      })
      .int('A quantidade deve ser um número inteiro')
      .min(0, 'A quantidade não pode ser negativa')
  ),

  disponivel: z
    .boolean()
});
