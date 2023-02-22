import { cssBp } from './cssBreakpoint'
interface IDeviceProps {
  iPad: string
  iPadPro: string
  mobile: string
}

const devices: IDeviceProps = {
  iPad: '768px',
  iPadPro: '1024px',
  mobile: `${cssBp.sm}px`,
}

export default devices
