import { StylesProvider } from '@mui/styles'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import GlobalStyle from '@digi-b2b/components/styles/global'
import { themeOptions } from '@digi-b2b/components/styles/theme/material-theme'

/**
 * StoryProvider is a place to store all of `providers` if want to show the stories
 */
export const StoryProvider = ({ children, globals }: { children: any, globals: any }): JSX.Element => {
  const theme = createTheme(themeOptions)

  return (
    <StylesProvider injectFirst>
      <ThemeProvider theme={theme}>
        {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
        <CssBaseline />
        <GlobalStyle />
        {children}
      </ThemeProvider>
    </StylesProvider>
  )
}
