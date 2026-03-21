// @ts-nocheck
import React, { ReactNode } from 'react';
import Style from './style';
import { useProviderContext } from '../Provider';
import { Image } from '../Util/primitives';
import { SparkCheckCircleFill } from '@agentscope-ai/icons';
import Dot from '../Markdown/core/plugins/cursor/Dot';
import Spin from './Spin';

export interface IImageGeneratorProps {
  width?: number;
  height?: number;
  src?: string;
  loadingText?: string;
  doneText?: string;
  skeleton?: ReactNode;
  skeletonText?: string;
  block?: boolean;
}


const ImageGenerator: React.FC<IImageGeneratorProps> = (props) => {
  const { getPrefixCls } = useProviderContext() as { getPrefixCls: (s: string) => string };

  const prefixCls = getPrefixCls('image-generator');
  const { block, skeletonText, width = 320, height = 320, src, loadingText = 'Painting...', doneText = 'Paint Completed' } = props;

  const skeleton = props.skeleton || <div className={`${prefixCls}-default-skeleton`} style={{ width: '100%', height: '100%' }}>
    <div className={`${prefixCls}-default-skeleton-bg`}>
      <Spin />
    </div>
    <div className={`${prefixCls}-default-skeleton-content`}>
      <img
        className={`${prefixCls}-default-skeleton-icon`}
        src="https://img.alicdn.com/imgextra/i2/O1CN01M1X8yM1MWUC7u3Go5_!!6000000001442-54-tps-72-72.apng"
      />
      {skeletonText && <div className={`${prefixCls}-default-skeleton-text`}>{skeletonText}</div>}
    </div>
  </div>;

  const loading = !src;
  const size: React.CSSProperties = block ? { aspectRatio: `${width}/${height}` } : { width, height };

  return <>
    <Style />
    <div className={prefixCls}>
      <div className={`${prefixCls}-text`}>
        {loading ? <Dot /> : <SparkCheckCircleFill className={`${prefixCls}-text-success`} />}
        {loading ? <span style={{ paddingLeft: 20 }}>{loadingText}</span> : doneText}
      </div>

      <div className={`${prefixCls}-wrapper`} style={size}>
        {loading ? skeleton : <Image width={'100%'} height={'100%'} src={src} />}
      </div>
    </div>
  </>
};

export default ImageGenerator;
