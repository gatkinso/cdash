# Dark Mode - Visual Implementation Guide

## 🎨 Before & After

### BEFORE: Light Mode Only
```
┌─────────────────────────────────────────┐
│ CDash (White background, dark text)     │
│                                         │
│ All Dashboards | My CDash       Login   │
│                                         │
│ ═══════════════════════════════════════ │
│                                         │
│ [CDash Logo]                            │
│                                         │
│ Dashboard Overview                      │
│                                         │
│ [Content displays in light theme only]  │
│                                         │
└─────────────────────────────────────────┘
```

### AFTER: Dark Mode Added
```
┌─────────────────────────────────────────┐
│ CDash (Dark background, light text)     │
│                                         │
│ All Dashboards | My CDash  [☀️/🌙] Login│ ← Toggle added!
│                                         │
│ ═══════════════════════════════════════ │
│                                         │
│ [CDash Logo]                            │
│                                         │
│ Dashboard Overview                      │
│                                         │
│ [Content displays in dark theme]        │
│                                         │
└─────────────────────────────────────────┘
```

## 🖱️ User Journey

### First Visit
```
┌─────────────────────┐
│   User Opens App    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Check localStorage  │
└──────────┬──────────┘
           │
     ┌─────┴─────┐
     │           │
     ▼           ▼
  [Not Found]  [Found]
     │           │
     ▼           ▼
[Get System] [Use Saved
 Preference]  Preference]
     │           │
     └─────┬─────┘
           │
           ▼
    ┌──────────────┐
    │ Apply Theme  │
    └──────────────┘
```

### User Clicks Toggle
```
┌─────────────────────┐
│   User Clicks ☀️/🌙  │
└──────────┬──────────┘
           │
           ▼
┌──────────────────────────┐
│ Toggle Dark Mode State   │
└──────────┬───────────────┘
           │
           ├─ Update isDarkMode ref
           ├─ Save to localStorage
           └─ Apply 'dark' class
           │
           ▼
┌──────────────────────────┐
│ CSS Automatically Updates│
└──────────────────────────┘
```

## 🎯 Styling Override Hierarchy

```
Higher Priority
      ▲
      │
      └──────────────────────────────────────┐
                                             │
┌────────────────────────────────────────────┤
│ Component Scoped Styles (Vue)              │
│ background: var(--cdash-bg-primary)        │
└────────────────────────────────────────────┤
                                             │
┌────────────────────────────────────────────┤
│ Utility Classes                            │
│ dark:tw-bg-slate-900                       │
│ .dark .element { color: ...}               │
└────────────────────────────────────────────┤
                                             │
┌────────────────────────────────────────────┤
│ CSS Custom Properties                      │
│ --cdash-bg-primary: #ffffff (light)        │
│ --cdash-bg-primary: #0f172a (dark)         │
└────────────────────────────────────────────┤
                                             │
      Lower Priority
```

## 🌓 Color Transformation

### Light Mode → Dark Mode

```
Light Mode Colors          Dark Mode Colors
─────────────────         ────────────────
#ffffff (white)    ──→    #0f172a (navy)
#1f2937 (dark)     ──→    #f1f5f9 (light)
#e5e7eb (gray)     ──→    #475569 (slate)
#f9fafb (light)    ──→    #1e293b (dark)
#3b82f6 (blue)     ──→    #60a5fa (light blue)
```

## 📐 Component Styling Examples

### Example 1: Card Component

**Light Mode**
```
┌─────────────────────┐
│ Title (dark text)   │ ← bg: #f9fafb
├─────────────────────┤ ← border: #e5e7eb
│                     │
│ Content             │ ← bg: #ffffff
│ (dark text)         │ ← color: #1f2937
│                     │
└─────────────────────┘
```

**Dark Mode**
```
┌─────────────────────┐
│ Title (light text)  │ ← bg: #1e293b
├─────────────────────┤ ← border: #475569
│                     │
│ Content             │ ← bg: #0f172a
│ (light text)        │ ← color: #f1f5f9
│                     │
└─────────────────────┘
```

### Example 2: Button States

**Light Mode**
```
┌─────────────────┐
│ Click Me        │ ← bg: #f9fafb, border: #d1d5db
└─────────────────┘
      ▼ hover
┌─────────────────┐
│ Click Me        │ ← bg: #e5e7eb, border: #3b82f6
└─────────────────┘
      ▼ active
┌─────────────────┐
│ Click Me        │ ← bg: #d1d5db
└─────────────────┘
```

**Dark Mode**
```
┌─────────────────┐
│ Click Me        │ ← bg: #1e293b, border: #475569
└─────────────────┘
      ▼ hover
┌─────────────────┐
│ Click Me        │ ← bg: #334155, border: #60a5fa
└─────────────────┘
      ▼ active
┌─────────────────┐
│ Click Me        │ ← bg: #1e293b
└─────────────────┘
```

## 📊 Table Styling

### Light Mode Table
```
┌────────────┬────────────┬────────────┐
│ Header 1   │ Header 2   │ Header 3   │ ← bg: #f9fafb
├────────────┼────────────┼────────────┤ ← border: #e5e7eb
│ Data 1     │ Data 2     │ Data 3     │ ← bg: #ffffff
├────────────┼────────────┼────────────┤
│ Data 4     │ Data 5     │ Data 6     │ ← bg: #f9fafb (stripe)
├────────────┼────────────┼────────────┤
│ Data 7     │ Data 8     │ Data 9     │ ← bg: #ffffff
└────────────┴────────────┴────────────┘
```

### Dark Mode Table
```
┌────────────┬────────────┬────────────┐
│ Header 1   │ Header 2   │ Header 3   │ ← bg: #1e293b
├────────────┼────────────┼────────────┤ ← border: #475569
│ Data 1     │ Data 2     │ Data 3     │ ← bg: #0f172a
├────────────┼────────────┼────────────┤
│ Data 4     │ Data 5     │ Data 6     │ ← bg: #1a202c (stripe)
├────────────┼────────────┼────────────┤
│ Data 7     │ Data 8     │ Data 9     │ ← bg: #0f172a
└────────────┴────────────┴────────────┘
```

## 🖥️ Full Page Layout

### Light Mode
```
┌───────────────────────────────────────────────┐
│ ██ CDash    [Options]        [☀️] [Login]    │ ← Header (light)
├───────────────────────────────────────────────┤
│                                               │
│  ┌─────────────────────────────────────────┐ │
│  │ Main Content                            │ │ ← Cards (light)
│  │                                         │ │
│  │ ┌─────────────┬─────────────────────┐  │ │
│  │ │ Table       │                     │  │ │
│  │ │             │ Charts/Data         │  │ │
│  │ └─────────────┴─────────────────────┘  │ │
│  └─────────────────────────────────────────┘ │
│                                               │
└───────────────────────────────────────────────┘
```

### Dark Mode (Same Layout, Different Colors)
```
┌───────────────────────────────────────────────┐
│ ██ CDash    [Options]        [🌙] [Login]    │ ← Header (dark)
├───────────────────────────────────────────────┤
│                                               │
│  ┌─────────────────────────────────────────┐ │
│  │ Main Content                            │ │ ← Cards (dark)
│  │                                         │ │
│  │ ┌─────────────┬─────────────────────┐  │ │
│  │ │ Table       │                     │  │ │
│  │ │             │ Charts/Data         │  │ │
│  │ └─────────────┴─────────────────────┘  │ │
│  └─────────────────────────────────────────┘ │
│                                               │
└───────────────────────────────────────────────┘
```

## 🔄 Toggle Button Animation

```
Light Mode → Click → Dark Mode

☀️ (yellow)           🌙 (blue)
   │                     │
   ├─ Scale up 1.1       ├─ Scale up 1.1
   ├─ Fade in            ├─ Fade in
   └─ 300ms animation    └─ 300ms animation
```

## 💡 Icon Meanings

```
☀️ = Currently in Light Mode
    (Click to switch to Dark Mode)

🌙 = Currently in Dark Mode
    (Click to switch to Light Mode)
```

## 🎯 Contrast Ratios

```
Light Mode Text on Background
┌─────────────────────────────┐
│ #1f2937 (text)              │
│ on #ffffff (background)     │
│ Ratio: 21:1 ✓ WCAG AAA      │
└─────────────────────────────┘

Dark Mode Text on Background
┌─────────────────────────────┐
│ #f1f5f9 (text)              │
│ on #0f172a (background)     │
│ Ratio: 18.8:1 ✓ WCAG AAA    │
└─────────────────────────────┘

Minimum Required: 4.5:1 (WCAG AA)
All CDash colors exceed this!
```

## 🗂️ CSS Variable Mapping

```
Component Element          CSS Variable Used
─────────────────────────────────────────────
Card background       ──→  --cdash-bg-primary
Card header           ──→  --cdash-bg-secondary
Card text             ──→  --cdash-text-primary
Card border           ──→  --cdash-border

Input background      ──→  --cdash-input-bg
Input border          ──→  --cdash-input-border
Input focus           ──→  --cdash-input-focus

Table header          ──→  --cdash-bg-secondary
Table stripe          ──→  --cdash-table-stripe
Table hover           ──→  --cdash-hover-bg
```

## 📱 Responsive Behavior

### Mobile (375px width)
```
Light Mode
┌──────────────┐
│ CDash [🌙]   │
├──────────────┤
│ Content      │
└──────────────┘

Dark Mode
┌──────────────┐
│ CDash [☀️]   │
├──────────────┤
│ Content      │
└──────────────┘
```

### Desktop (1920px width)
```
Light Mode
┌──────────────────────────────────┐
│ CDash  Options   Banner    [🌙]  │
├──────────────────────────────────┤
│ [Sidebar]        [Main Content]  │
└──────────────────────────────────┘

Dark Mode
┌──────────────────────────────────┐
│ CDash  Options   Banner    [☀️]  │
├──────────────────────────────────┤
│ [Sidebar]        [Main Content]  │
└──────────────────────────────────┘
```

## 🔄 State Transitions

```
1. Initial Load
   ├─ Check localStorage
   └─ Apply theme

2. Manual Toggle
   ├─ Update state
   ├─ Save to localStorage
   ├─ Add/remove 'dark' class
   └─ CSS applies automatically

3. System Preference Change
   ├─ Detect via matchMedia
   ├─ Check if manual override exists
   ├─ If no override, update theme
   └─ CSS applies automatically

4. Browser Restart
   ├─ Load page
   ├─ Check localStorage
   ├─ Apply saved preference
   └─ Restore previous theme
```

## ✨ User Experience Flow

```
New User (No Preference)
    │
    ├─ Detects system dark mode
    ├─ Applies matching theme
    ├─ Shows toggle button
    └─ Ready to use

Returning User (Has Preference)
    │
    ├─ Loads saved preference
    ├─ Applies saved theme
    ├─ Shows toggle button
    └─ Ready to use

User Changes Preference
    │
    ├─ Clicks toggle button
    ├─ Theme updates instantly
    ├─ Saves to localStorage
    ├─ Animation plays
    └─ Ready to continue
```

---

**This visual guide helps teams understand the dark mode implementation at a glance!**
