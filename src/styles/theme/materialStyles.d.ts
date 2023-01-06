import '@mui/material/styles'

export interface Color {
    50: string
    100: string
    200: string
    300: string
    400: string
    500: string
    600: string
    700: string
    800: string
    900: string
}

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: false; // hide old breakpoints, do not use for new components
    sm: false;
    md: false;
    lg: false;
    xl: false;
    mobile: true; // add meaning breakpoints for new component
    tablet: true;
    tabletLandscape: true;
    laptop: true;
    desktop: true;
  }

  type PaletteColorOptions = Color

  // eslint-disable-next-line @typescript-eslint/no-empty-interface
  export interface PaletteColor extends Color {}

  interface Palette {
    neutral: Palette['primary'] & Color & {
      0: string
    };
    primary: Palette['primary'] & Color
    success: Palette['primary'] & Color
    error: Palette['primary'] & Color
    info: Palette['primary'] & Color
    warning: Palette['primary'] & Color
  }
  interface PaletteOptions {
    neutral: PaletteOptions['primary'] & Color & {
      0: string
    };
    primary: PaletteOptions['primary'] & Color
    success: PaletteOptions['primary'] & Color
    error: PaletteOptions['primary'] & Color
    info: PaletteOptions['primary'] & Color
    warning: PaletteOptions['primary'] & Color
  }

  interface TypographyVariants {
    p1: React.CSSProperties;
    p2: React.CSSProperties;
    menu: React.CSSProperties;
    subText: React.CSSProperties;
    mainNav: React.CSSProperties;
  }

  // allow configuration using `createTheme`
  interface TypographyVariantsOptions {
    p1?: React.CSSProperties;
    p2?: React.CSSProperties;
    menu?: React.CSSProperties;
    subText?: React.CSSProperties;
    mainNav?: React.CSSProperties;
  }
}


declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true;
  }
}


// Update the Typography's variant prop options
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    p1: true;
    p2: true;
    menu: true;
    subText: true;
    mainNav: true;
  }
}
