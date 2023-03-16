import { DocsContainer, DocsContainerProps } from '@storybook/addon-docs'

import { StoryProvider } from './StoryProvider'

type MDXContainerProps = {
    children: React.ReactNode
} & DocsContainerProps;

/**
 * Component MDXContainer wrap docs container, use it when writing MDX doc pages
 * ThemeContext (available as story's 'decorators') not working in MDX page, this is the way to overwriting docs container
 * {@link https://github.com/storybookjs/storybook/blob/next/addons/docs/docs/recipes.md#overwriting-docs-container Overwriting docs container}.
 */

export const MDXContainer = ({ children, context }: MDXContainerProps): JSX.Element => (
  <DocsContainer context={context}>
    <StoryProvider globals={context.globals}>
      {children}
    </StoryProvider>
  </DocsContainer>
)
