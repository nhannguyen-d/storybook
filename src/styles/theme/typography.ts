import { TypographyOptions } from '@mui/material/styles/createTypography'
import { rem } from 'polished'
// import { Theme } from '@mui/material'

const typography: TypographyOptions = {
  fontFamily: [
    'Sofia',
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
  ].join(','),
  allVariants: {
    overflowWrap: 'break-word',
  },
  h1: {
    fontFamily: 'Sofia, sans-serif',
    fontSize: rem(56),
    color: '#003963',
    fontWeight: 'bold',
    lineHeight: rem(60),
  },
  h2: {
    fontFamily: 'Sofia, sans-serif',
    fontSize: rem(34),
    color: '#003963',
    fontWeight: 'bold',
    lineHeight: rem(40),
  },
  h3: {
    fontFamily: 'Sofia, sans-serif',
    fontSize: rem(24),
    color: '#003963',
    fontWeight: 'bold',
    lineHeight: rem(30),
  },
  h4: {
    fontFamily: 'Sofia, sans-serif',
    fontSize: rem(18),
    color: '#003963',
    fontWeight: 'bold',
    lineHeight: rem(24),
  },
  p1: {
    fontFamily: 'Sofia, sans-serif',
    fontSize: rem(20),
    color: '#003963',
    fontWeight: 'bold',
    lineHeight: rem(30),
  },
  p2: {
    fontFamily: 'Roboto, sans-serif',
    fontSize: rem(16),
    color: '#001446',
    lineHeight: rem(26),
  },
  menu: {
    fontFamily: 'Roboto, sans-serif',
    fontSize: rem(15),
    color: '#001446',
    lineHeight: rem(17),
  },
  subText: {
    fontFamily: 'Roboto, sans-serif',
    fontSize: rem(14),
    color: '#001446',
    lineHeight: rem(18),
  },
  mainNav: {
    fontFamily: 'Sofia, sans-serif',
    fontSize: rem(20),
    color: '#001446',
    lineHeight: rem(22),
  },
}


export default typography
