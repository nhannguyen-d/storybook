import { createTheme } from '@mui/material/styles'
import typography from './typography'
import palette from './palette'
import breakpoints from './breakpoints'
import { MuiButton } from './components'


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
