import { ref, watch, computed } from 'vue';

const STORAGE_KEY = 'cdash-dark-mode';

// Track dark mode state
const isDarkMode = ref(false);

/**
 * Initialize dark mode based on user preference or system setting
 */
function initializeDarkMode() {
  const stored = localStorage.getItem(STORAGE_KEY);
  
  if (stored !== null) {
    // Use stored preference
    isDarkMode.value = stored === 'true';
  } else {
    // Use system preference
    isDarkMode.value = window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  applyDarkMode();
}

/**
 * Apply dark mode class to document root
 */
function applyDarkMode() {
  const html = document.documentElement;
  if (isDarkMode.value) {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }
}

/**
 * Toggle dark mode on/off
 */
function toggleDarkMode() {
  isDarkMode.value = !isDarkMode.value;
  localStorage.setItem(STORAGE_KEY, String(isDarkMode.value));
  applyDarkMode();
}

/**
 * Set dark mode to a specific value
 * @param {boolean} value - True for dark mode, false for light mode
 */
function setDarkMode(value) {
  isDarkMode.value = value;
  localStorage.setItem(STORAGE_KEY, String(value));
  applyDarkMode();
}

/**
 * Listen for system preference changes
 */
function watchSystemPreference() {
  const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
  
  const handleChange = (e) => {
    // Only apply system preference if user hasn't made a manual choice
    if (localStorage.getItem(STORAGE_KEY) === null) {
      isDarkMode.value = e.matches;
      applyDarkMode();
    }
  };

  darkModeQuery.addEventListener('change', handleChange);

  return () => {
    darkModeQuery.removeEventListener('change', handleChange);
  };
}

/**
 * Composable for managing dark mode
 */
export function useDarkMode() {
  // Initialize on first use
  if (!isDarkMode.value && localStorage.getItem(STORAGE_KEY) === null && 
      !window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // Only initialize if not already set up
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null && !document.documentElement.classList.contains('dark')) {
      initializeDarkMode();
    }
  }

  const darkModeClass = computed(() => ({
    dark: isDarkMode.value,
  }));

  const toggleClass = computed(() => ({
    'dark:tw-bg-slate-800': true,
    'dark:tw-text-white': true,
  }));

  return {
    isDarkMode,
    isDark: computed(() => isDarkMode.value),
    toggleDarkMode,
    setDarkMode,
    darkModeClass,
    toggleClass,
  };
}

// Initialize on module load
if (typeof document !== 'undefined') {
  // Check if already initialized
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === null && document.documentElement.classList.contains('dark')) {
    // Dark class already present, update our state
    isDarkMode.value = true;
  } else {
    initializeDarkMode();
  }
  watchSystemPreference();
}

export { initializeDarkMode, toggleDarkMode, setDarkMode, isDarkMode };
