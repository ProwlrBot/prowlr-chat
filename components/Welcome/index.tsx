// @ts-nocheck
import React from 'react';
export interface IWelcomeProps {
  /**
   * @description 欢迎页面的主标题，支持文本或React元素
   * @descriptionEn Main title of the welcome page, supports text or React elements
   */
  title?: React.ReactNode | string;

  /**
   * @description 欢迎页面的描述文本，用于补充说明或引导用户
   * @descriptionEn Description text of the welcome page for supplementary explanation or user guidance
   */
  desc?: React.ReactNode | string;

  /**
   * @description 欢迎页面的品牌标识，支持图片URL或自定义React元素
   * @descriptionEn Brand logo of the welcome page, supports image URL or custom React elements
   */
  logo?: React.ReactNode | string;

  /**
   * @description 欢迎组件的内联样式对象，用于自定义外观
   * @descriptionEn Inline style object for the welcome component for customizing appearance
   */
  style?: React.CSSProperties;
}

export default function Welcome(props: IWelcomeProps) {
  const logoEle = typeof props.logo === 'string'
    ? <img style={{ display: 'block', marginRight: 20 }} src={props.logo} alt="" />
    : props.logo;

  return (
    <div style={{ display: 'flex', alignItems: 'center', ...props.style }}>
      {logoEle}
      <div>
        <div style={{ fontSize: 24, lineHeight: '36px', fontWeight: 'bold', color: 'var(--pb-text-primary, #fafafa)' }}>{props.title}</div>
        <div style={{ marginTop: 4, fontSize: 24, lineHeight: '36px', color: 'var(--pb-text-secondary, #a1a1aa)' }}>{props.desc}</div>
      </div>
    </div>
  );
}