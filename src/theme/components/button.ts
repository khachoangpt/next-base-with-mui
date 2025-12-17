import type { Components } from '@mui/material/styles'

export const MuiButton: Components['MuiButton'] = {
  variants: [
    {
      props: { size: 'large' },
      style: {
        fontSize: '18px',
        fontWeight: 'bold',
        lineHeight: '150%',
        paddingTop: '13.5px',
        paddingBottom: '13.5px',
      },
    },
  ],
  defaultProps: {
    variant: 'contained',
    style: { textTransform: 'none' },
    size: 'large',
  },
  styleOverrides: {},
}
