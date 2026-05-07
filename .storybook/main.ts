const config = {
  stories: ['../components/**/*.stories.@(tsx|mdx)'],
  addons: ['@storybook/addon-docs'],

  framework: {
    name: '@storybook/nextjs',
    options: {},
  }
};

export default config;
