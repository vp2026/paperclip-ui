# Paperclip UI

A production-grade React component library built with TypeScript, Vite, and Tailwind CSS. Fully accessible (WCAG 2.1 AA), responsive, and theme-aware with dark mode support.

[![npm version](https://img.shields.io/npm/v/@paperclip/ui.svg)](https://www.npmjs.com/package/@paperclip/ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Build Status](https://github.com/paperclip-ui/react/workflows/PR%20Checks/badge.svg)](https://github.com/paperclip-ui/react/actions)
[![Code Coverage](https://img.shields.io/badge/coverage-70%25-brightgreen)](https://github.com/paperclip-ui/react)

## Features

- **9 Core Components**: Button, Input, Card, Modal, Select, Checkbox, Radio, Switch, Notification
- **4 Composite Components**: Form, Toolbar, Navigation, Dialog
- **Fully Accessible**: WCAG 2.1 Level AA certified with keyboard navigation support
- **Dark Mode**: Built-in dark mode with CSS variables
- **Responsive**: Mobile-first design that works on all screen sizes
- **TypeScript**: 100% TypeScript with full type safety
- **Customizable**: CSS Modules with easy theming
- **Well Documented**: Comprehensive API docs with Storybook examples
- **Tested**: 70%+ test coverage with unit and accessibility tests

## Quick Start

### Installation

```bash
npm install @paperclip/ui
# or
yarn add @paperclip/ui
# or
pnpm add @paperclip/ui
```

### Basic Usage

```tsx
import { Button } from '@paperclip/ui';

export function App() {
  return (
    <Button variant="primary" size="md">
      Click me
    </Button>
  );
}
```

## Components

### Core Components

| Component | Description | Status |
|-----------|-------------|--------|
| **Button** | Primary action component with multiple variants | ✅ Ready |
| **Input** | Text input with validation and states | ✅ Ready |
| **Card** | Container for content grouping | ✅ Ready |
| **Modal** | Dialog overlay with focus management | ✅ Ready |
| **Select** | Dropdown selector | ✅ Ready |
| **Checkbox** | Multi-select control | ✅ Ready |
| **Radio** | Single-select control | ✅ Ready |
| **Switch** | Toggle control | ✅ Ready |
| **Notification** | Toast/alert messages | ✅ Ready |

### Composite Components

- **Form**: Complete form handling with validation
- **Toolbar**: Navigation and action groups
- **Navigation**: Menu and breadcrumb support
- **Dialog**: Complex modal composition

## Documentation

Visit the [full documentation](https://paperclip-ui.github.io) for:

- [Component API Reference](https://paperclip-ui.github.io/components)
- [Installation Guide](https://paperclip-ui.github.io/docs/installation)
- [Theming Guide](https://paperclip-ui.github.io/docs/theming)
- [Accessibility Guidelines](https://paperclip-ui.github.io/docs/accessibility)
- [Examples](https://paperclip-ui.github.io/examples)

### View Components in Storybook

```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006) to explore components interactively.

## Development

### Setup

```bash
# Clone the repository
git clone https://github.com/paperclip-ui/react.git
cd react

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build components
npm run build

# Run Storybook
npm run storybook
```

### Project Structure

```
src/
├── components/          # Component implementations
│   ├── Button/
│   ├── Input/
│   ├── Card/
│   └── ...
├── styles/             # Global styles and theme
├── utils/              # Utility functions
└── index.ts           # Component exports
```

### Scripts

```bash
# Development
npm run dev           # Start Vite dev server
npm run build         # Build component library
npm run preview       # Preview build output

# Testing
npm test             # Run all tests
npm test:watch      # Run tests in watch mode
npm run test:a11y   # Run accessibility tests
npm run test:coverage # Generate coverage report

# Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
npm run format       # Format code with Prettier

# Documentation
npm run storybook       # Start Storybook dev server
npm run storybook:build # Build Storybook static site
npm run docs:build     # Build API documentation

# Bundling
npm run build:size    # Analyze bundle size
```

## API Overview

### Button

```tsx
<Button
  variant="primary" // 'primary' | 'secondary' | 'ghost'
  size="md"         // 'sm' | 'md' | 'lg'
  disabled={false}
  onClick={() => {}}
>
  Click me
</Button>
```

### Input

```tsx
<Input
  type="text"
  placeholder="Enter text..."
  value=""
  onChange={(e) => {}}
  error="Optional error message"
  disabled={false}
/>
```

### Modal

```tsx
<Modal open={isOpen} onOpenChange={setIsOpen}>
  <Modal.Header>Title</Modal.Header>
  <Modal.Body>Content</Modal.Body>
  <Modal.Footer>
    <Button>Close</Button>
  </Modal.Footer>
</Modal>
```

See [Component Documentation](#documentation) for complete API reference.

## Accessibility

All components follow WCAG 2.1 Level AA guidelines:

- **Semantic HTML**: Proper use of HTML elements
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: ARIA labels and descriptions
- **Color Contrast**: 4.5:1 minimum contrast ratio
- **Focus Management**: Visible focus indicators

Test accessibility with:

```bash
npm run test:a11y          # Automated axe tests
npm run storybook          # Manual testing
```

## Dark Mode

Dark mode is built-in and automatic based on system preferences:

```tsx
import { useTheme } from '@paperclip/ui';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Toggle Theme
    </button>
  );
}
```

## Theming

Customize component styles using CSS variables:

```css
:root {
  --color-primary: #007acc;
  --color-secondary: #6c757d;
  --color-success: #28a745;
  --color-error: #dc3545;
  --color-warning: #ffc107;
  --color-info: #17a2b8;
  
  --font-primary: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --border-radius: 4px;
  --transition-duration: 200ms;
}

[data-theme='dark'] {
  --color-primary: #0f88d9;
  --color-background: #1e1e1e;
  --color-text: #ffffff;
}
```

See [Theming Guide](https://paperclip-ui.github.io/docs/theming) for complete customization options.

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

Quick start:

```bash
# Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/react.git
cd react

# Create a feature branch
git checkout -b feature/my-feature

# Make your changes and run tests
npm test
npm run lint
npm run type-check

# Submit a pull request
```

## Code of Conduct

Please review our [Code of Conduct](./CODE_OF_CONDUCT.md) to understand our community standards.

## License

MIT © 2024 Paperclip UI. See [LICENSE](./LICENSE) for details.

## Support

- **Documentation**: [paperclip-ui.github.io](https://paperclip-ui.github.io)
- **Issues**: [GitHub Issues](https://github.com/paperclip-ui/react/issues)
- **Discussions**: [GitHub Discussions](https://github.com/paperclip-ui/react/discussions)
- **Email**: [support@paperclip-ui.com](mailto:support@paperclip-ui.com)

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for version history and changes.

---

Built with ❤️ by the Paperclip UI team
