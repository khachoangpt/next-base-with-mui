import '@mui/material/Button'
import '@mui/material/Autocomplete'

declare module '@mui/material/Button' {
  interface ButtonPropsSizeOverrides {
    xs: true
  }
}
