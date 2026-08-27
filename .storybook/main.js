

import { dirname, resolve } from "path"

import { fileURLToPath } from "url"

const storybookDir = dirname(fileURLToPath(import.meta.url))

/**
* This function is used to resolve the absolute path of a package.
* It is needed in projects that use Yarn PnP or are set up within a monorepo.
*/
function getAbsolutePath(value) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)))
}

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  "stories": [
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-docs')
  ],
  "framework": getAbsolutePath('@storybook/react-vite'),
  "features": {
    "sidebarOnboardingChecklist": false,
    "menuOnboardingChecklist": false
  },
  "viteFinal": async (config) => {
    const aliases = Array.isArray(config.resolve?.alias)
      ? config.resolve.alias
      : Object.entries(config.resolve?.alias ?? {}).map(([find, replacement]) => ({
          find,
          replacement
        }))

    return {
      ...config,
      resolve: {
        ...config.resolve,
        alias: [
          {
            find: /^@wildchopper\/ui$/,
            replacement: resolve(storybookDir, '../packages/ui/src/index.ts')
          },
          ...aliases
        ]
      }
    }
  }
};
export default config;
