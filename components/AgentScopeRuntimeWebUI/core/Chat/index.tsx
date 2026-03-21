// @ts-nocheck
import { useProviderContext } from "@prowlrbot/chat";
import Input from "./Input";
import MessageList from "./MessageList";
import Style from './styles';
import useChatController from "./hooks/useChatController";

export default function Chat() {
  const prefixCls = (useProviderContext() as { getPrefixCls: (s: string) => string }).getPrefixCls('chat-anywhere-chat');
  const { handleSubmit, handleCancel } = useChatController();

  return <>
    <Style />
    <div className={prefixCls}>
      <MessageList onSubmit={handleSubmit} />
      <Input onCancel={handleCancel} onSubmit={handleSubmit} />
    </div>
  </>;
}