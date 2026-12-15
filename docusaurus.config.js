// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'My IVY Work',
  tagline: 'Features and tasks I built on IVY Amplify',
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
        title: 'My IVY Work',
        items: [
          {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'},
          {to: '/changelog', label: 'Changelog', position: 'left'},
          {href: 'https://github.com/Selashkumar/IVY-docs', label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: `My IVY Amplify work · ${new Date().getFullYear()}`,
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
