# Dark Mode Quick Reference

## Using Dark Mode in Your Code

### Vue Components with Tailwind

```vue
<template>
  <div class="tw-bg-white dark:tw-bg-slate-900">
    <p class="tw-text-gray-900 dark:tw-text-white">
      This text adapts to dark mode
    </p>
    <button class="tw-bg-blue-500 dark:tw-bg-blue-600">
      Click me
    </button>
  </div>
</template>
```

### Vue Components with CSS Variables

```vue
<template>
  <div class="my-container">
    Content here
  </div>
</template>

<style scoped>
.my-container {
  background-color: var(--cdash-bg-primary);
  color: var(--cdash-text-primary);
  border: 1px solid var(--cdash-border);
}

.my-container input {
  background-color: var(--cdash-input-bg);
  border-color: var(--cdash-input-border);
  color: var(--cdash-text-primary);
}
</style>
```

### Using Dark Mode State

```javascript
import { useDarkMode } from '@/composables/useDarkMode.js';

export default {
  setup() {
    const { isDarkMode, toggleDarkMode } = useDarkMode();
    
    const handleThemeChange = () => {
      toggleDarkMode();
    };
    
    return { isDarkMode, handleThemeChange };
  }
}
```

### SCSS Files

```scss
// In .scss files, CSS variables work automatically
.my-component {
  background: var(--cdash-bg-primary);
  color: var(--cdash-text-primary);
  border: 1px solid var(--cdash-border);
  
  &:hover {
    background: var(--cdash-hover-bg);
  }
}
```

### Legacy HTML/Blade Templates

```html
<div style="background-color: var(--cdash-bg-primary); color: var(--cdash-text-primary);">
  Your content
</div>

<!-- Or use class -->
<div class="cdash-bg-primary cdash-text-primary">
  Your content
</div>
```

## CSS Variables Reference

### Backgrounds
- `--cdash-bg-primary` - Main background color
- `--cdash-bg-secondary` - Secondary background (headers, panels)
- `--cdash-bg-tertiary` - Tertiary background (nested elements)

### Text Colors  
- `--cdash-text-primary` - Main text color
- `--cdash-text-secondary` - Secondary text (muted)
- `--cdash-text-tertiary` - Tertiary text (less prominent)

### Borders
- `--cdash-border` - Primary border color
- `--cdash-border-light` - Light border color

### Forms
- `--cdash-input-bg` - Input background
- `--cdash-input-border` - Input border
- `--cdash-input-focus` - Focus/active color

### Effects
- `--cdash-hover-bg` - Hover state background
- `--cdash-table-stripe` - Table striped row background
- `--cdash-shadow` - Light shadow
- `--cdash-shadow-lg` - Dark shadow

## Tailwind Dark Mode Classes

### Backgrounds
```html
<div class="tw-bg-white dark:tw-bg-slate-900"></div>
<div class="tw-bg-gray-50 dark:tw-bg-slate-800"></div>
```

### Text
```html
<p class="tw-text-gray-900 dark:tw-text-white"></p>
<p class="tw-text-gray-600 dark:tw-text-gray-300"></p>
```

### Borders
```html
<div class="tw-border-gray-200 dark:tw-border-gray-700"></div>
```

### Hover States
```html
<button class="tw-hover:bg-gray-100 dark:tw-hover:bg-gray-800"></button>
```

## Common Patterns

### Card/Panel
```vue
<template>
  <div class="card">
    <div class="card-header">Title</div>
    <div class="card-body">Content</div>
  </div>
</template>

<style scoped>
.card {
  background-color: var(--cdash-bg-primary);
  border: 1px solid var(--cdash-border);
  border-radius: 8px;
}

.card-header {
  background-color: var(--cdash-bg-secondary);
  border-bottom: 1px solid var(--cdash-border);
  padding: 16px;
  font-weight: bold;
}

.card-body {
  padding: 16px;
  color: var(--cdash-text-primary);
}
</style>
```

### Table
```html
<table>
  <thead>
    <tr>
      <th>Header</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Data</td>
    </tr>
  </tbody>
</table>

<style>
table {
  background-color: var(--cdash-bg-primary);
  color: var(--cdash-text-primary);
  border-collapse: collapse;
}

table thead {
  background-color: var(--cdash-bg-secondary);
}

table th,
table td {
  border: 1px solid var(--cdash-border);
  padding: 12px;
}

table tbody tr:nth-child(odd) {
  background-color: var(--cdash-table-stripe);
}

table tbody tr:hover {
  background-color: var(--cdash-hover-bg);
}
</style>
```

### Form Input
```html
<input 
  type="text" 
  placeholder="Enter text"
  class="form-input"
/>

<style>
.form-input {
  background-color: var(--cdash-input-bg);
  border: 1px solid var(--cdash-input-border);
  color: var(--cdash-text-primary);
  padding: 8px 12px;
  border-radius: 4px;
}

.form-input:focus {
  outline: none;
  border-color: var(--cdash-input-focus);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}
</style>
```

### Button
```html
<button class="btn">Click me</button>

<style>
.btn {
  background-color: var(--cdash-hover-bg);
  color: var(--cdash-text-primary);
  border: 1px solid var(--cdash-border);
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.btn:hover {
  background-color: var(--cdash-bg-tertiary);
}

.btn:active {
  background-color: var(--cdash-bg-secondary);
}
</style>
```

## DaisyUI Theme Colors

Light mode uses default DaisyUI colors. Dark mode defines:

```javascript
dark: {
  'primary': '#6366f1',
  'base-100': '#0f172a',      // Main background
  'base-200': '#1e293b',      // Secondary background
  'base-300': '#334155',      // Tertiary background
  'base-content': '#f1f5f9',  // Main text
  // ... more colors in tailwind.config.js
}
```

Use with Tailwind:
```html
<button class="tw-btn tw-btn-primary">Primary Button</button>
<div class="tw-bg-base-100 tw-text-base-content">Content</div>
```

## Testing

### Check Dark Mode State
```javascript
// In browser console
localStorage.getItem('cdash-dark-mode')  // 'true' or 'false'
document.documentElement.classList.contains('dark')  // true/false
```

### Force Dark Mode
```javascript
localStorage.setItem('cdash-dark-mode', 'true');
document.documentElement.classList.add('dark');
```

### Force Light Mode
```javascript
localStorage.setItem('cdash-dark-mode', 'false');
document.documentElement.classList.remove('dark');
```

### Clear Preference
```javascript
localStorage.removeItem('cdash-dark-mode');
location.reload();
```

## Troubleshooting

### Styles not applying in dark mode?
1. Check if you're using correct class/variable names
2. Verify CSS file loaded (check Network tab)
3. Check if `dark` class is on `<html>` element
4. Ensure specificity doesn't override dark mode styles

### Too much contrast/Not enough contrast?
1. Check WCAG standards: aim for 4.5:1 ratio for text
2. Adjust colors in tailwind.config.js or CSS variables
3. Test with contrast checker tools

### Toggle button not working?
1. Check browser console for errors
2. Verify DarkModeToggle component is rendered
3. Check if JavaScript is enabled
4. Try clearing cache

## Resources

- [docs/dark-mode.md](docs/dark-mode.md) - Full implementation guide
- [DARK_MODE_IMPLEMENTATION.md](DARK_MODE_IMPLEMENTATION.md) - Change summary
- [Tailwind Dark Mode Docs](https://tailwindcss.com/docs/dark-mode)
- [MDN prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)
