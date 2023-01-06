import { ThemeProvider as StyledThemeProvider } from 'styled-components'
import { ThemeProvider, createTheme, Theme } from '@mui/material/styles'
import { StyledEngineProvider } from '@mui/material'
import CssBaseline from '@mui/material/CssBaseline'
import GlobalStyle from '@digi-b2b/components/styles/global'
import themeOptions from '../../styles/theme'

interface Props{
  theme: Theme
  children?: React.ReactNode
}


const ThemeProviderFixed = StyledThemeProvider as unknown as React.FC<React.PropsWithChildren<Props>>

/**
 * StoryProvider is a place to store all of `providers` if want to show the stories
 */
export const StoryProvider = ({ children, globals }: { children: any, globals: any }): JSX.Element => {
  const theme = createTheme(themeOptions)

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProviderFixed theme={theme}>
        <ThemeProvider theme={theme}>
          {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
          <CssBaseline />
          <GlobalStyle />
          {children}
        </ThemeProvider>
      </ThemeProviderFixed>
    </StyledEngineProvider>
  )
}
