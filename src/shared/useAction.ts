/**
 * [INPUT]: Vue 生命周期、页面刷新函数和本地化错误文案。
 * [OUTPUT]: useAction 串行执行写入并限时显示成功状态。
 * [POS]: 弹窗和设置页共用的操作反馈。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { onUnmounted, ref } from 'vue';

export function useAction(refresh: () => Promise<void>, fallback: () => string) {
  const busy = ref(false);
  const error = ref('');
  const notice = ref(false);
  let timer: number | undefined;
  onUnmounted(() => window.clearTimeout(timer));

  async function action(operation: () => Promise<void>) {
    if (busy.value) return;
    window.clearTimeout(timer);
    busy.value = true;
    error.value = '';
    notice.value = false;
    try {
      await operation();
      await refresh();
      notice.value = true;
      timer = window.setTimeout(() => { notice.value = false; }, 2400);
    } catch (e) {
      error.value = e instanceof Error ? e.message : fallback();
    } finally {
      busy.value = false;
    }
  }
  return { action, busy, error, notice };
}
