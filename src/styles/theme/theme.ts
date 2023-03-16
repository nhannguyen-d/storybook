import { createTheme } from '@mui/material/styles'

import breakpoints from './breakpoints'
import { MuiButton } from './components'
import palette from './palette'
import typography from './typography'

const theme = createTheme({
  palette,
  typography,
  breakpoints,
  components: {
    MuiButton,
  },
})

export const createThemeWithCustomPalette = (newPalette: any) => createTheme({
  palette: { ...palette, ...newPalette },
  typography,
  breakpoints,
  components: {
    MuiButton,
  },
})

export default theme
