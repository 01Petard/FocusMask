<script setup lang="ts">
/**
 * [INPUT]: Vue 属性和勾选事件。
 * [OUTPUT]: 模式开关。
 * [POS]: ModeSwitch 视图。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { useId } from 'vue';
defineProps<{ icon?: 'clean' | 'media' | 'privacy'; label: string; help?: string; checked: boolean; disabled?: boolean }>();
defineEmits<{ change: [boolean] }>();
const id = useId();
</script>
<template>
  <label class="mode-row" :for="id">
    <svg v-if="icon" class="mode-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path v-if="icon === 'clean'" d="M3 5h18M6 12h12M9 19h6" />
      <path v-else-if="icon === 'media'" d="M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-5 5 6M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0" />
      <path v-else d="M2 7 12 2l10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5" />
    </svg>
    <span class="mode-text"><span class="mode-label">{{ label }}</span><span v-if="help" class="mode-help">{{ help }}</span></span>
    <input :id="id" class="switch" type="checkbox" role="switch" :checked="checked" :disabled="disabled" @change="$emit('change', ($event.target as HTMLInputElement).checked)">
  </label>
</template>
