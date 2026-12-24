/**
 * [INPUT]: 语言订阅、翻译文案和显示模式列表。
 * [OUTPUT]: 响应式翻译及语言、显示模式选项。
 * [POS]: 弹窗与设置页共用的本地化选项。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { computed, onUnmounted, ref } from 'vue';
import { getLanguage, subscribeLanguage, t as translate, type TextKey } from './i18n';
import { displayModes } from './types';
export function useLanguage() {
  const language = ref(getLanguage());
  const unsubscribe = subscribeLanguage(value => { language.value = value; });
  onUnmounted(unsubscribe);
  const t = (key: TextKey) => { void language.value; return translate(key); };
  const languageOptions = computed(() => [
    { value: 'auto', label: t('languageAuto') }, { value: 'zh-CN', label: '简体中文' }, { value: 'en', label: 'English' }
  ]);
  const displayOptions = computed(() => displayModes.map(value => ({ value, label: t(value) })));
  return { t, language, languageOptions, displayOptions };
}
