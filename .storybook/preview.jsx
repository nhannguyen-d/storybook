import React from 'react'
// import { addons } from '@storybook/addons'
// import { LIVE_EXAMPLES_ADDON_ID } from 'storybook-addon-live-examples'
import { StoryProvider } from '@stb/components/blocks/StoryProvider'
// import scope from './scope'

import './styles.scss';

export const parameters = {
    actions: { argTypesRegex: '^on[A-Z].*' },
    layout: 'fullscreen',
    controls: { expanded: true },
    backgrounds: {
        grid: {
            disable: true
        },
        disable: true
    }
};

// addons.setConfig({
//     [LIVE_EXAMPLES_ADDON_ID]: {
//         scope,
//     },
// });

const withAppProvider = (Story, { globals }) =>
{
    return (
        <StoryProvider globals={globals}>
            <Story />
        </StoryProvider>
    );
};

const withAppWrapper = (Story) =>
{
    return <Story />;
};

export const decorators = [
    withAppProvider,
    withAppWrapper
];
