/**
 * [INPUT]: 扩展根节点、显示模式和系统深色偏好。
 * [OUTPUT]: 将实际配色写入根节点，仅自动模式监听系统变化。
 * [POS]: 弹窗、设置页和网页内控件各自绑定一个根节点。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import type { DisplayMode } from './types';

export function bindTheme(root: HTMLElement) {
  const system = window.matchMedia?.('(prefers-color-scheme: dark)');
  const followSystem = () => { root.dataset.focusmaskTheme = system?.matches ? 'dark' : 'light'; };
  return (mode: DisplayMode = 'auto') => {
    if (mode === 'auto') {
      followSystem();
      system?.addEventListener('change', followSystem);
    } else {
      system?.removeEventListener('change', followSystem);
      root.dataset.focusmaskTheme = mode;
    }
  };
}
