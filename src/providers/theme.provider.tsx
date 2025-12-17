'use client'

import { CssBaseline, ThemeProvider as MuiThemeProvider } from '@mui/material'
import { theme } from '@/theme'

type Props = {
  children: React.ReactNode
}

const ThemeProvider = ({ children }: Props) => {
  return (
    <MuiThemeProvider theme={theme}>
      {children}
      <CssBaseline />
    </MuiThemeProvider>
  )
}

export default ThemeProvider
