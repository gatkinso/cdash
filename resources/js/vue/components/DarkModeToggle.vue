<template>
  <button
    @click="toggleDarkMode"
    class="dark-mode-toggle"
    :title="isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
    :aria-label="isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
  >
    <span v-if="!isDarkMode" class="toggle-icon sun-icon" aria-hidden="true">
      <!-- Sun icon for light mode -->
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    </span>
    <span v-else class="toggle-icon moon-icon" aria-hidden="true">
      <!-- Moon icon for dark mode -->
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    </span>
  </button>
</template>

<script>
import { defineComponent } from 'vue';
import { useDarkMode } from '@/composables/useDarkMode.js';

export default defineComponent({
  name: 'DarkModeToggle',
  setup() {
    const { isDarkMode, toggleDarkMode } = useDarkMode();

    return {
      isDarkMode,
      toggleDarkMode,
    };
  },
});
</script>

<style scoped>
.dark-mode-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  margin: 0 8px;
  border: none;
  border-radius: 6px;
  background-color: transparent;
  color: currentColor;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  font-size: 18px;
  line-height: 1;
}

.dark-mode-toggle:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.dark .dark-mode-toggle:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.dark-mode-toggle:focus {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.toggle-icon {
  display: inline-flex;
  width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.3s ease-in-out;
}

.sun-icon,
.moon-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.sun-icon svg,
.moon-icon svg {
  width: 100%;
  height: 100%;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Tailwind dark mode support */
:global(.dark) .dark-mode-toggle {
  color: #f1f5f9;
}
</style>
