// @ts-nocheck
import { useChatAnywhereOptions } from "../Context/ChatAnywhereOptionsContext";
import { InnerHeader, InnerList, InnerAdder } from '../Sessions';
import { useProviderContext } from "@prowlrbot/chat";
import Style from './styles';
import { useContext } from "react";
import { Drawer } from '../../../Util/primitives';
import { ChatAnyWhereLayoutContext } from "../Context/ChatAnywhereLayoutContext";


export default function Header() {
  const prefixCls = (useProviderContext() as { getPrefixCls: (s: string) => string }).getPrefixCls('chat-anywhere');
  const { narrowMode, rightHeader } = useChatAnywhereOptions(v => v.theme);
  const { toggleCollapsed, collapsed } = useContext(ChatAnyWhereLayoutContext);

  return <>
    <Style />

    <div
      className={`${prefixCls}-layout-right-header`}
    >
      {
        narrowMode ? <InnerHeader className={`${prefixCls}-default-header-inner`} /> : null
      }
      {
        rightHeader && <div className={`${prefixCls}-default-header-right`}>{rightHeader}</div>
      }
    </div>

    {
      narrowMode && <Drawer
        width="80vw"
        styles={{ body: { padding: 0 } }}
        open={collapsed}
        onClose={toggleCollapsed}
        title={null}
        closable={false} placement="left">

        <div className={`${prefixCls}-sessions`}>
          <InnerList narrowMode />
          <InnerAdder narrowMode />
        </div>
      </Drawer>
    }
  </>;
}