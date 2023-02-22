import { Merge } from '../../utils/mixins'

export interface IColor {
  color: Merge<typeof baseColor, typeof commonColor>
}

const baseColor = {
  primary: '#3b4765',
  secondary: '#17acd0',
  error: '#f44336',
  warning: '#ff9800',
  info: '#2196f3',
  success: '#4caf50',
  black: {
    o: '#000',
    a1: 'rgba(0, 0, 0, 0.84)',
    a2: 'rgba(0, 0, 0, 0.54)',
    a3: 'rgba(0, 0, 0, 0.34)',
  },
  white: {
    o: '#fff',
    a1: 'rgba(255, 255, 255, 0.94)',
    a2: 'rgba(255, 255, 255, 0.74)',
    a3: 'rgba(255, 255, 255, 0.44)',
  },
} as const

const commonColor = {
  link: baseColor.black.a1,
  linkHover: baseColor.primary,
  border: {
    black: {
      a1: 'rgba(0, 0, 0, 0.15)',
      a2: 'rgba(0, 0, 0, 0.1)',
      a3: 'rgba(0, 0, 0, 0.05)',
    },
    white: {
      a1: 'rgba(255, 255, 255, 0.15)',
      a2: 'rgba(255, 255, 255, 0.1)',
      a3: 'rgba(255, 255, 255, 0.05)',
    },
    gray: {
      a1: 'rgba(224, 224, 224, 1)',
    },
  },
} as const

const cssColor: IColor = {
  color: {
    ...baseColor,
    ...commonColor,
  },
}

export default cssColor
