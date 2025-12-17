import type { Palette, TypographyVariantsOptions } from '@mui/material'

export const typography:
  | TypographyVariantsOptions
  | ((palette: Palette) => TypographyVariantsOptions) = {}
