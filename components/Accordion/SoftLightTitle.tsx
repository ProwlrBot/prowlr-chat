// @ts-nocheck
import { useProviderContext } from '@prowlrbot/chat';
// theme detection via provider context

export default function (props: { children }) {
  const { theme, getPrefixCls } = useProviderContext() as { getPrefixCls: (s: string) => string };
  const isDarkMode = theme?.algorithm === 'dark';
  const prefixCls = getPrefixCls('accordion-soft-light-title');

  return <div
    className={prefixCls}
    style={isDarkMode ? {} : { color: 'rgba(38, 36, 76, 0.88)' }}
  >{props.children}</div>
}