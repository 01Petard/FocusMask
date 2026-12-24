/**
 * [INPUT]: Chrome 扩展消息和共享版本号。
 * [OUTPUT]: 校验快照版本并同步界面语言和显示模式。
 * [POS]: 弹窗与设置页访问后台的消息入口。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { bindTheme } from './theme';
import type { Request, Response, Snapshot } from './types';
import { errorText, t, setLanguage } from './i18n';
import { VERSION } from './version';
const applyTheme = bindTheme(document.documentElement);
export async function send<T>(message: Request): Promise<T> {
  if (typeof chrome === 'undefined' || !chrome.runtime?.id) throw new Error(t('unavailable'));
  const response: Response<T> = await chrome.runtime.sendMessage(message);
  if (!response?.ok) throw new Error(errorText(response?.error ?? 'page-unavailable'));
  if (message.type === 'snapshot' && (response.data as { version?: string })?.version !== VERSION) throw new Error(t('reloadExtension'));
  if (message.type === 'snapshot') {
    const { language, displayMode } = (response.data as Snapshot).global;
    setLanguage(language ?? 'auto');
    applyTheme(displayMode);
  }
  return response.data;
}
export function setupLanguage() {
  setLanguage();
}
