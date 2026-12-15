// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'IVY Amplify Docs',
  tagline: 'Feature guide and user manual for IVY Amplify',
  favicon: 'img/favicon.ico',

  future: {v4: true},

  url: 'https://selashkumar.github.io',
  baseUrl: '/IVY-docs/',
  organizationName: 'Selashkumar',
  projectName: 'IVY-docs',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  // .md = plain Markdown (HTML comments allowed), .mdx = MDX with React components
  markdown: {format: 'detect'},

  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/', // docs are the home page
          sidebarPath: './sidebars.js',
          showLastUpdateTime: true,
        },
        blog: {
          routeBasePath: 'changelog',
          path: 'changelog',
          blogTitle: 'Changelog',
          blogDescription: 'Daily log of features, fixes and doc updates',
          blogSidebarTitle: 'Recent updates',
          blogSidebarCount: 'ALL',
          showReadingTime: false,
          onInlineTags: 'ignore',
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: 'IVY Amplify Docs',
        logo: {alt: 'IVY', src: 'img/logo.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'guide', position: 'left', label: 'User Guide'},
          {type: 'docSidebar', sidebarId: 'admin', position: 'left', label: 'CMS / Admin'},
          {type: 'docSidebar', sidebarId: 'developer', position: 'left', label: 'Developer'},
          {to: '/changelog', label: 'Changelog', position: 'left'},
          {href: 'https://github.com/Selashkumar/IVY-docs', label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: `IVY Amplify documentation · ${new Date().getFullYear()}`,
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
