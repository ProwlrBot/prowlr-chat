import { useProviderContext } from '@agentscope-ai/chat';
// theme detection via provider context

export default function (props: { children }) {
  const { theme, getPrefixCls } = useProviderContext();
  const isDarkMode = theme?.algorithm === 'dark';
  const prefixCls = getPrefixCls('accordion-soft-light-title');

  return <div
    className={prefixCls}
    style={isDarkMode ? {} : { color: 'rgba(38, 36, 76, 0.88)' }}
  >{props.children}</div>
}