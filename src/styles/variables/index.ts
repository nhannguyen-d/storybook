import cssBase from './cssBase'
import cssColor from './cssColor'
import devices from './cssDevice'

const css = {
  ...cssColor,
  ...cssBase,
  devices,
}

export default css
