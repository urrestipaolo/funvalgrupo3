import { z } from "zod";

export const pedidoSchema = z.object({
  cliente_id: z.number().int().positive(),
  producto_id: z.number().int().positive(),
  cantidad: z.number().positive(),
});

export const actualizarPedidoSchema = pedidoSchema.partial();
