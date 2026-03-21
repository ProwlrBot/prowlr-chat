// @ts-nocheck
import { useProviderContext } from "@prowlrbot/chat";

export default function () {
  const { getPrefixCls } = useProviderContext() as { getPrefixCls: (s: string) => string };
  const prefixCls = getPrefixCls('bubble-loading');

  return <div className={prefixCls} >
    <div className={`${prefixCls}-dot1`} />
    <div className={`${prefixCls}-dot2`} />
    <div className={`${prefixCls}-dot3`} />
    <div className={`${prefixCls}-text`}>-</div>
  </div>
}