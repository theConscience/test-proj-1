import { z } from 'zod'

export const CardSchema = z.object({
  id: z.number(),
  title: z.string(),
  category: z.string(),
  location: z.string(),
  rating: z.number(),
  logoSvg: z.string().optional(),
  logoUrl: z.string().optional(),
  logoUrlLight: z.string().optional(),
  logoUrlDark: z.string().optional(),
  detailsBtnText: z.string().optional(),
})

export type Card = z.infer<typeof CardSchema>
//
// Отдельно экспортируем интерфейс для Vue SFC (без zod)
export interface CardProps {
  id: number
  title: string
  category: string
  location: string
  rating: number
  logoSvg?: string
  logoUrl?: string
  logoUrlLight?: string
  logoUrlDark?: string
  detailsBtnText?: string
}
