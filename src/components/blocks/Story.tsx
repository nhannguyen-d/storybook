import { ToastContainer } from 'react-toastify'
import { Canvas, Story as SBStory, StoryProps as SBStoryProps } from '@storybook/addon-docs'

import 'react-toastify/dist/ReactToastify.css'

type StoryProps = {
    id: string
} & SBStoryProps

export const Story = (props: StoryProps): JSX.Element => (
  <Canvas withToolbar={false}>
    <SBStory {...props} />
    <ToastContainer theme="colored" />
  </Canvas>
)
