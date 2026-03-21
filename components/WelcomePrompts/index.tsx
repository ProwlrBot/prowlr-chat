// @ts-nocheck
import React from 'react';
import { Avatar } from '../Util/primitives';

export interface IWelcomePromptsProps {
  /**
   * @description 欢迎语
   * @descriptionEn Greeting text
   */
  greeting?: string | React.ReactElement;
  /**
   * @description 描述信息
   * @descriptionEn Description text
   */
  description?: string | React.ReactElement;
  /**
   * @description 头像
   * @descriptionEn Avatar
   */
  avatar?: string | React.ReactElement;
  /**
   * @description 提示语列表
   * @descriptionEn Prompt list
   */
  prompts?: (
    | { label?: string; value: string; icon?: React.ReactElement }
    | string
  )[];
  /**
   * @description 点击提示语时的回调
   * @descriptionEn Callback when a prompt is clicked
   */
  onClick?: (query: string) => void;
}

export default function WelcomePrompts(props: IWelcomePromptsProps) {
  const { greeting, avatar, description, prompts, onClick } = props;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      {avatar && (
        typeof avatar === 'string'
          ? <Avatar src={avatar} shape="square" size={64} />
          : avatar
      )}
      {greeting && <div style={{ fontSize: 24, fontWeight: 'bold', color: 'var(--pb-text-primary, #fafafa)' }}>{greeting}</div>}
      {description && <div style={{ fontSize: 14, color: 'var(--pb-text-secondary, #a1a1aa)' }}>{description}</div>}
      {prompts && prompts.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
          {prompts.map(item => {
            const prompt = typeof item === 'string'
              ? { label: item, value: item }
              : { ...item, label: item.label || item.value, value: item.value };

            return (
              <Prompt key={prompt.value} prompt={prompt} onClick={onClick} />
            );
          })}
        </div>
      )}
    </div>
  );
}

function Prompt(props: {
  prompt: { label: string; value: string; icon?: React.ReactElement };
  onClick?: (query: string) => void;
}) {
  return (
    <div
      onClick={() => props.onClick?.(props.prompt.value)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px',
        borderRadius: 8, border: '1px solid var(--pb-border, #3f3f46)',
        background: 'var(--pb-bg-surface, #18181b)', cursor: 'pointer',
        color: 'var(--pb-text-primary, #fafafa)', fontSize: 14,
      }}
    >
      {props.prompt.icon}
      <span>{props.prompt.label}</span>
      <span style={{ marginLeft: 'auto', color: 'var(--pb-text-tertiary, #71717a)' }}>→</span>
    </div>
  );
}
