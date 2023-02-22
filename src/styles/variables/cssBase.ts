import { Merge } from '../../utils/mixins'
import { IBp, cssBp } from './cssBreakpoint'

interface IFontSize {
  fontSize: number
  em: (target: number, based: number) => string
  rem: (target: number) => string
}

interface ICommon {
  bp: IBp
  gutter: number
  fontFamily: string
  headingFontFamily: string
  codeFontFamily: string
  lineHeight: number
  linkDecoration: string
  linkHoverDecoration: string
  borderRadius: number
}

type TPreBase = Merge<IFontSize, ICommon>

interface IBase {
  base: TPreBase
  table: {
    cellPd: string
    thFontWeight: string
  }
  container: {
    width: string
  }
  transition: {
    duration: string
  }
  layout: {
    navbarWidth: string
    navbarWidthMid: string
    headerHeight: string
  }
}

export const cssFontSize: IFontSize = {
  fontSize: 16,
  em: (target, based) => (target / based) + 'em',
  rem: function (size) {
    return (size / this.fontSize) + 'rem'
  },
}

const cssBase: IBase = {
  base: {
    ...cssFontSize,
    gutter: 16,
    fontFamily:
      '"Source Sans Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
    headingFontFamily: '"Alatsi", "Roboto", "Helvetica", "Arial", sans-serif',
    codeFontFamily: 'SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    lineHeight: 1.5,
    linkDecoration: 'none',
    linkHoverDecoration: 'underline',
    bp: cssBp,
    borderRadius: 4,
  },
  table: {
    cellPd: '.75rem',
    thFontWeight: '400',
  },
  container: {
    width: cssFontSize.rem(1156),
  },
  transition: {
    duration: '200ms',
  },
  layout: {
    navbarWidth: '250px',
    navbarWidthMid: '60px',
    headerHeight: '64px',
  },
}

export default cssBase
