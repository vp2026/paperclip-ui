# Contributing to Paperclip UI

Thank you for your interest in contributing to Paperclip UI! This document provides guidelines and instructions for contributing to our component library.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Making Changes](#making-changes)
- [Component Development](#component-development)
- [Testing](#testing)
- [Accessibility](#accessibility)
- [Submitting Changes](#submitting-changes)
- [Code Style](#code-style)
- [Documentation](#documentation)

## Code of Conduct

Please review our [Code of Conduct](./CODE_OF_CONDUCT.md) before contributing. We're committed to providing a welcoming and inclusive environment for all contributors.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/paperclip-ui.git
   cd paperclip-ui
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/paperclip-ui/react.git
   ```

## Development Setup

### Prerequisites

- Node.js 18+ (check `.nvmrc` for exact version)
- npm 9+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build components
npm run build

# Build Storybook
npm run storybook
```

## Making Changes

### Create a Branch

Always create a new branch for your work:

```bash
# Update main first
git fetch upstream
git rebase upstream/main

# Create feature branch
git checkout -b feature/short-description
```

Branch naming conventions:
- `feature/` - New features or enhancements
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `test/` - Test improvements
- `chore/` - Build, dependencies, tooling

### Commit Messages

Write clear, concise commit messages:

```
feat: add size variants to Button component

- Add 'sm', 'md', 'lg' size props
- Update documentation
- Add tests for each size variant
```

Start with a type:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `test:` - Testing
- `chore:` - Maintenance
- `perf:` - Performance improvement
- `refactor:` - Code refactoring

## Component Development

### Creating a New Component

1. **Create the component file** in `src/components/`:
   ```
   src/components/MyComponent/
   ├── MyComponent.tsx
   ├── MyComponent.stories.tsx
   ├── MyComponent.test.tsx
   ├── MyComponent.module.css
   └── index.ts
   ```

2. **Follow the component template**:
   ```typescript
   import React from 'react';
   import styles from './MyComponent.module.css';

   interface MyComponentProps {
     /** Component description */
     children: React.ReactNode;
     /** Optional class name */
     className?: string;
   }

   /**
    * MyComponent is a flexible component that...
    *
    * @example
    * ```tsx
    * <MyComponent>Content</MyComponent>
    * ```
    */
   export const MyComponent = React.forwardRef<
     HTMLDivElement,
     MyComponentProps
   >(({ children, className }, ref) => {
     return (
       <div ref={ref} className={`${styles.root} ${className || ''}`}>
         {children}
       </div>
     );
   });

   MyComponent.displayName = 'MyComponent';
   ```

3. **Ensure accessibility**:
   - Use semantic HTML
   - Include proper ARIA attributes
   - Support keyboard navigation
   - Maintain color contrast ratios (WCAG AA)

4. **Add Storybook stories** in `MyComponent.stories.tsx`:
   ```typescript
   export default {
     title: 'Components/MyComponent',
     component: MyComponent,
   };

   export const Default = () => <MyComponent>Default</MyComponent>;
   export const WithContent = () => (
     <MyComponent>Custom content here</MyComponent>
   );
   ```

5. **Add comprehensive tests** in `MyComponent.test.tsx`

### Component Checklist

- [ ] Component file created with proper structure
- [ ] TypeScript interfaces defined
- [ ] JSDoc comments added
- [ ] Storybook stories created (2+ variants)
- [ ] Unit tests written (70%+ coverage)
- [ ] Accessibility tests included
- [ ] Responsive design verified
- [ ] Dark mode support added
- [ ] Exported from `index.ts`

## Testing

### Unit Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test MyComponent.test.tsx

# Run with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

### Accessibility Tests

```bash
# Run axe accessibility tests
npm run test:a11y

# Manual testing with Storybook
npm run storybook
```

### Testing Guidelines

- Aim for >70% coverage
- Test user interactions, not implementation
- Include edge cases
- Test keyboard navigation
- Verify ARIA attributes

Example test:

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MyComponent } from './MyComponent';

describe('MyComponent', () => {
  it('renders children content', () => {
    render(<MyComponent>Test content</MyComponent>);
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup();
    render(<MyComponent>Content</MyComponent>);
    await user.tab();
    // Add assertions
  });
});
```

## Accessibility

All components must meet WCAG 2.1 Level AA standards:

- **Semantic HTML**: Use proper HTML elements
- **Color Contrast**: Minimum 4.5:1 for text
- **Keyboard Navigation**: Full keyboard support
- **ARIA Labels**: Proper labels for screen readers
- **Focus Management**: Visible focus indicators
- **Testing**: Use axe, Lighthouse, and manual testing

Use the `data-testid` attribute for test queries, not for a11y.

## Submitting Changes

### Before Submitting

1. **Update with main branch**:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run full test suite**:
   ```bash
   npm test
   npm run lint
   npm run type-check
   npm run build
   ```

3. **Ensure accessibility**:
   ```bash
   npm run test:a11y
   npm run storybook
   ```

### Create a Pull Request

1. **Push to your fork**:
   ```bash
   git push origin feature/short-description
   ```

2. **Create PR on GitHub** with:
   - Clear title describing the change
   - Description explaining why and what
   - Reference to related issues (#123)
   - Screenshots for visual changes
   - Checklist of testing performed

3. **PR Title Format**:
   ```
   feat(Button): add size variants
   fix(Modal): correct focus trap behavior
   docs: update component guidelines
   ```

### PR Checklist

- [ ] Tests pass (`npm test`)
- [ ] Type checking passes (`npm run type-check`)
- [ ] Linting passes (`npm run lint`)
- [ ] Build succeeds (`npm run build`)
- [ ] Accessibility tests pass (`npm run test:a11y`)
- [ ] Documentation updated
- [ ] Changelog updated
- [ ] No breaking changes (or clearly documented)

### Code Review

- Be open to feedback
- Respond to all comments
- Make requested changes in new commits
- Ask questions if unclear
- Thank reviewers for their time

## Code Style

### TypeScript

- Use strict mode
- No `any` types
- Prefer interfaces over types for components
- Use const assertions where helpful

### CSS

- Use CSS Modules
- Follow BEM naming: `.component__element--modifier`
- Support dark mode with `dark:` prefix
- Mobile-first responsive design
- Avoid hardcoded colors (use CSS variables)

```css
.button {
  /* Light mode styles */
  background: var(--color-primary);
  color: var(--color-text);
}

.button:dark {
  /* Dark mode styles */
  background: var(--color-primary-dark);
  color: var(--color-text-dark);
}
```

### React Best Practices

- Use functional components with hooks
- Forward refs where needed
- Memoize when appropriate
- Use proper event typing
- Avoid prop drilling (use context for shared state)

## Documentation

### README Updates

Update `README.md` if your change affects:
- Component API
- Installation instructions
- Usage examples
- Configuration

### Component Documentation

Document all components with:
- Purpose and use case
- Props interface with JSDoc
- Multiple Storybook examples
- Edge cases and edge behaviors
- Accessibility considerations
- Dark mode support notes

### Changelog

Update `CHANGELOG.md` with your changes:

```markdown
## [Unreleased]

### Added
- New `size` prop for Button component

### Fixed
- Modal focus trap behavior on mobile

### Changed
- Updated Button documentation
```

## Questions?

- Open an issue for questions
- Check existing issues first
- Discussion forum: [GitHub Discussions](https://github.com/paperclip-ui/react/discussions)
- Email: [contact@paperclip-ui.com](mailto:contact@paperclip-ui.com)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Paperclip UI! We appreciate your effort and creativity. 🎉
