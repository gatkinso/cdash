# Dark Mode Implementation Guide

## Overview

CDash now supports industry-standard dark mode with the following features:

- **Automatic detection** of system preference (prefers-color-scheme)
- **Manual override** with persistent user preference using localStorage
- **Smooth transitions** between light and dark themes
- **Comprehensive color scheme** for all UI components
- **Accessibility-first** design following WCAG standards

## Architecture

### Components & Files

#### 1. **Tailwind Configuration** (`tailwind.config.js`)
- Enabled dark mode using `darkMode: 'class'` strategy
- Defined comprehensive DaisyUI light and dark theme palettes
- Provides CSS class-based dark mode support

#### 2. **SCSS Utilities** (`resources/sass/dark-mode.scss`)
- CSS custom properties (variables) for colors and styles
- Light and dark mode variable definitions
- Utility classes for common elements (inputs, buttons, tables, etc.)
- Imported into the main `app.scss` for Vue components

#### 3. **CSS Styles** (`resources/css/dark-mode.css`)
- Dark mode support for legacy AngularJS and PHP components
- CSS variable-based theming
- Styles for legacy UI elements (headers, navigation, forms, etc.)

#### 4. **Vue Composable** (`resources/js/composables/useDarkMode.js`)
- `useDarkMode()` - Main composable for dark mode management
- System preference detection using `matchMedia('prefers-color-scheme: dark')`
- localStorage persistence (key: `cdash-dark-mode`)
- Reactive state management with Vue 3 composition API
- Automatic class application to `<html>` element

#### 5. **Toggle Component** (`resources/js/vue/components/DarkModeToggle.vue`)
- User-facing button to toggle dark mode
- Shows sun icon in light mode, moon icon in dark mode
- Animated transitions between states
- Accessible with ARIA labels and keyboard support
- Integrated into header for easy access

#### 6. **Integration**
- `resources/js/vue/app.js` - Registers DarkModeToggle component and initializes dark mode
- `resources/views/components/header.blade.php` - Adds toggle button to header UI
- `resources/views/cdash.blade.php` - Loads dark-mode.css stylesheet

## Usage

### For Users

1. **Automatic Mode**: If no preference is set, the app respects your system's dark mode setting
2. **Manual Toggle**: Click the sun/moon icon in the top-right header to toggle dark mode
3. **Persistent**: Your preference is saved and remembered across sessions

### For Developers

#### Using Dark Mode Styles in Vue Components

```vue
<template>
  <div class="tw-bg-base-100 dark:tw-bg-slate-900">
    <p class="tw-text-base-content dark:tw-text-slate-100">
      This text adapts to dark mode
    </p>
  </div>
</template>
```

#### Using the useDarkMode Composable

```javascript
import { useDarkMode } from '@/composables/useDarkMode.js';

export default {
  setup() {
    const { isDarkMode, toggleDarkMode, setDarkMode } = useDarkMode();
    
    return {
      isDarkMode,      // Boolean ref - reactive dark mode state
      toggleDarkMode,  // Function - toggle dark mode
      setDarkMode,     // Function - set specific state (true/false)
    };
  }
}
```

#### Using CSS Variables in Custom Styles

In SCSS:
```scss
.my-component {
  background-color: var(--cdash-bg-primary);
  color: var(--cdash-text-primary);
  border-color: var(--cdash-border);
}
```

Available CSS Variables:
- `--cdash-bg-primary` - Primary background
- `--cdash-bg-secondary` - Secondary background
- `--cdash-bg-tertiary` - Tertiary background
- `--cdash-text-primary` - Primary text color
- `--cdash-text-secondary` - Secondary text color
- `--cdash-text-tertiary` - Tertiary text color
- `--cdash-border` - Primary border color
- `--cdash-border-light` - Light border color
- `--cdash-input-bg` - Input background
- `--cdash-input-border` - Input border
- `--cdash-input-focus` - Input focus color

### Adding Dark Mode to Legacy Components

For AngularJS or legacy PHP components, use CSS variables:

```html
<div style="background-color: var(--cdash-bg-primary); color: var(--cdash-text-primary);">
  Content here
</div>
```

Or add CSS classes:
```css
.my-legacy-element {
  background-color: var(--cdash-bg-primary);
  color: var(--cdash-text-primary);
}
```

## Color Palettes

### Light Mode
- **Primary Background**: #ffffff
- **Secondary Background**: #f9fafb
- **Tertiary Background**: #f3f4f6
- **Primary Text**: #1f2937
- **Border**: #e5e7eb

### Dark Mode
- **Primary Background**: #0f172a
- **Secondary Background**: #1e293b
- **Tertiary Background**: #334155
- **Primary Text**: #f1f5f9
- **Border**: #475569

Refer to `tailwind.config.js` for complete color definitions.

## Best Practices

1. **Always use CSS variables** for colors instead of hardcoded values
2. **Test in both modes** - ensure components are readable in light and dark modes
3. **Use Tailwind's dark mode prefix** for Vue components: `dark:tw-bg-slate-900`
4. **Consider contrast ratios** - maintain WCAG AA standards (4.5:1 for text)
5. **Use semantic color names** - e.g., `--cdash-success`, `--cdash-error`

## Building & Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run production
```

The build process will:
1. Compile SCSS files (including `dark-mode.scss`)
2. Minify CSS files (including `dark-mode.css`)
3. Bundle Vue components with dark mode support
4. Version assets for caching

## Browser Support

- Chrome/Edge 79+
- Firefox 55+
- Safari 12.1+
- All modern browsers support `prefers-color-scheme` and CSS custom properties

## Testing

### Manual Testing
1. Toggle dark mode via the sun/moon icon
2. Refresh the page - preference should persist
3. Clear localStorage and refresh - should use system preference
4. Test on AngularJS pages and Vue pages
5. Verify all colors are readable in both modes

### Unit Tests
The dark mode functionality can be tested with:
```javascript
// Test localStorage persistence
localStorage.setItem('cdash-dark-mode', 'true');
// Test system preference detection
matchMedia('(prefers-color-scheme: dark)').matches
// Test HTML class application
document.documentElement.classList.contains('dark')
```

## Troubleshooting

### Dark mode not applying
1. Check browser console for errors
2. Verify CSS files are loaded: Check Network tab in DevTools
3. Clear browser cache and localStorage
4. Check if JavaScript is enabled

### Colors look wrong
1. Verify `dark-mode.css` and `dark-mode.scss` are compiled
2. Check CSS variable values in DevTools Inspector
3. Ensure media query `(prefers-color-scheme: dark)` is detected correctly

### Toggle button not appearing
1. Verify DarkModeToggle component is registered in `app.js`
2. Check if Vue is initialized on the page
3. Inspect HTML to see if `<dark-mode-toggle>` element is present

## Future Enhancements

- Add theme customization options (e.g., user can choose between multiple dark themes)
- Implement scheduled dark mode (dark mode at night, light during day)
- Add high contrast mode option
- Create theme selector in user settings
- Support for system-level theme switching events

## References

- [MDN - prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)
- [Tailwind CSS - Dark Mode](https://tailwindcss.com/docs/dark-mode)
- [DaisyUI - Themes](https://daisyui.com/docs/themes/)
- [WCAG Color Contrast Standards](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
