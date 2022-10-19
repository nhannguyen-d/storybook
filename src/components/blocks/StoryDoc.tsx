import { Source, Props } from '@storybook/addon-docs'

import { StoryTabs, StoryTabsProps, DocHeader, DocHeaderProps } from '@stb/components/UI'

export type StoryDocProps = {
    component?: React.ComponentType<any>
    importPath: string
} & DocHeaderProps & Omit<StoryTabsProps, 'properties'>

export const StoryDoc = (props: StoryDocProps): JSX.Element => {
  const { name, status, component, description, importPath } = props

  return (
    <div>
      <DocHeader
        name={name}
        status={status}
      />

      <Source
        language='js'
        code={importPath}
      />

      <StoryTabs
        description={description}
        properties={component && <Props of={component} />}
      />
    </div>
  )
}
