import { Story as SBStory, Canvas, StoryProps as SBStoryProps } from '@storybook/addon-docs'

type StoryProps = {
    id: string
} & SBStoryProps

export const Story = (props: StoryProps): JSX.Element => (
  <Canvas withToolbar={false}>
    <SBStory {...props} />
  </Canvas>
)
