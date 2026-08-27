# GreatFrontEnd Design System

> [!WARNING]
> This project is a work in progress. Components, tokens, APIs, and repository structure may change at any time.

An independent implementation of design system challenges from [GreatFrontEnd](https://www.greatfrontend.com/). The repository is being built as a learning project and a place to review the implementation process; it is not an official GreatFrontEnd project.

## Packages

The repository currently contains two private npm workspace packages:

| Package | Purpose |
| --- | --- |
| `@wildchopper/tokens` | Primitive and semantic design tokens exposed as CSS custom properties. |
| `@wildchopper/ui` | React components built on top of `@wildchopper/tokens`. |

Both packages are marked as private. They are not intended to be published to npm or consumed as stable dependencies. The source is publicly available for inspection and review.

## Storybook

Storybook is used as the development environment and visual review surface for the component library. It contains an interactive playground and curated previews of the implemented components.

[Open the Storybook preview](https://wildchopper.github.io/greatfrontend-design/)

## Tech stack

- React
- TypeScript
- CSS custom properties
- npm workspaces
- Storybook with Vite
- GitHub Actions and GitHub Pages

## Local development

Install the workspace dependencies:

```bash
npm install
```

Start Storybook:

```bash
npm run storybook
```

Create a production Storybook build:

```bash
npm run build-storybook
```

## Repository structure

```text
greatfrontend-design/
├── packages/
│   ├── tokens/
│   └── ui/
├── stories/
├── .storybook/
└── .github/workflows/
```

## Availability

This repository is shared for learning and code review. No package releases, stable public API, backwards-compatibility guarantees, or usage support are currently planned.
