const dynamicImport = require('vite-plugin-dynamic-import');
const svgrPlugin = require('vite-plugin-svgr');
const path = require('path');
const { mergeConfig } = require('vite');

const join = (paths) => path.join(__dirname, paths);

module.exports = {
  stories: [
    '../docs/*.stories.mdx',
    '../docs/**/*.stories.mdx',
    '../../../packages/components/**/*.stories.@(js|jsx|ts|tsx|mdx)',
    '../../../packages/core/**/*.stories.@(js|jsx|ts|tsx|mdx)',
  ],
  addons: [
    // '@storybook/addon-knobs',
    // {
    //   name: '@storybook/addon-docs',
    //   options: { transcludeMarkdown: true },
    // },
    // 'storybook-addon-live-examples',
    '@storybook/addon-storysource',
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    // '../src/components/addons/ChangelogTab/register.tsx',
  ],
  framework: '@storybook/react',
  typescript: {
    check: false,
  },
  core: {
    'builder': '@storybook/builder-vite',
  },
  async viteFinal(config)
  {
    // Debug config
    // console.log('vite origin', config);

    config = mergeConfig(config, {
      define: { 'process.env': {} },
      build: {
        minify: false,
        commonjsOptions: {
          transformMixedEsModules: true,
        },
      },
      plugins: [
        dynamicImport.default(), // Support alias below
        svgrPlugin({
          svgrOptions: {
            icon: true,
            // ...svgr options (https://react-svgr.com/docs/options/)
          },
        }),
      ],
      resolve: {
        alias: {
          '@root': join('../../..'),
          '@stb': join('../src'),
          '@digi-b2b/components': join('../../../packages/components/src'),
          '@digi-b2b/scripts': join('../../../packages/scripts'),
          '@digi-b2b/search': join('../../../packages/core/search/src'),
          '@digi-b2b/design-system': join('../../../packages/core/design-system/src'),
        },
      },
    });

    // Debug config
    // console.log('vite after', config);

    return config;
  },
};
