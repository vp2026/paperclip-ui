# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-04-09

### Added

- **Initial Release** - Production-grade React component library
- **9 Core Components**:
  - Button (primary, secondary, ghost variants)
  - Input (text, email, password, number types)
  - Card (container with header/footer slots)
  - Modal (dialog with focus management)
  - Select (dropdown with search)
  - Checkbox (multi-select control)
  - Radio (single-select control)
  - Switch (toggle control)
  - Notification (toast/alert messages)

- **4 Composite Components**:
  - Form (complete form management)
  - Toolbar (navigation and action groups)
  - Navigation (menu and breadcrumb)
  - Dialog (complex modal composition)

- **Features**:
  - Full TypeScript support with type safety
  - WCAG 2.1 Level AA accessibility
  - Dark mode support with CSS variables
  - Responsive mobile-first design
  - Comprehensive component documentation
  - Storybook integration
  - 70%+ test coverage

- **Documentation**:
  - Complete API reference
  - Installation guide
  - Theming documentation
  - Accessibility guidelines
  - Contributing guide
  - Code of Conduct

- **DevOps**:
  - GitHub Actions CI/CD pipelines
  - Automated PR checks
  - Security scanning
  - Dependency management with Dependabot
  - npm publishing automation

### Component Details

#### Button

- Variants: primary, secondary, ghost
- Sizes: sm, md, lg
- States: default, hover, active, disabled, loading
- Full keyboard support

#### Input

- Text, email, password, number, tel types
- Validation support
- Error states
- Placeholder and label support
- Disabled state

#### Card

- Header, body, footer slots
- Configurable spacing
- Shadow and border options
- Responsive layout

#### Modal

- Customizable header and footer
- Focus trap management
- Backdrop click handling
- Escape key close support
- Accessible dialog role

#### Select

- Search functionality
- Multi-select option
- Keyboard navigation
- Customizable options
- Grouped options support

#### Checkbox

- Single and group selection
- Indeterminate state
- Label support
- Disabled state
- Accessible ARIA labels

#### Radio

- Group selection
- Label support
- Disabled state
- Keyboard navigation
- Accessible ARIA labels

#### Switch

- Toggle on/off
- Disabled state
- Label support
- Smooth transitions
- Accessible switch role

#### Notification

- Success, warning, error, info types
- Auto-dismiss option
- Custom actions
- Stacking support
- Accessible announcements

### Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

### Known Issues

None at this time.

---

## Format Notes

### Section Types

- **Added** - New features
- **Changed** - Changes in existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security fixes

### Version Format

- MAJOR version when you make incompatible API changes
- MINOR version when you add functionality in a backwards compatible manner
- PATCH version when you make backwards compatible bug fixes

### Release Process

1. Update this CHANGELOG with unreleased changes
2. Create a version tag (e.g., `v1.0.1`)
3. Push tag to GitHub
4. CI/CD automatically publishes to npm
5. GitHub Release is created automatically

---

For more information, see the [README](./README.md) and [Contributing Guide](./CONTRIBUTING.md).
