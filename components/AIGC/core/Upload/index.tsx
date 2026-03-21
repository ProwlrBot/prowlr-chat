// @ts-nocheck
import React from 'react';
import cls from 'classnames';
import { useProviderContext } from '@prowlrbot/chat';
import { SparkPlusLine } from '@agentscope-ai/icons';
import Upload from '../../../Util/Upload';
type DraggerProps = any;
import Style from './style';
import { IChatAnywhereConfigOnUpload } from '@prowlrbot/chat/ChatAnywhere/hooks/types';

type MediaUploadProps = Omit<DraggerProps, keyof IChatAnywhereConfigOnUpload> &
  IChatAnywhereConfigOnUpload & {
    className?: string;
  };

const Dragger = Upload.Dragger;

const MediaUpload: React.FC<MediaUploadProps> = (props) => {
  const { className, icon, ...restProps } = props;
  const { getPrefixCls } = useProviderContext();
  const prefixCls = getPrefixCls('media-upload');

  return (
    <>
      <Style />
      <Dragger
        showUploadList={false}
        className={cls(prefixCls, className)}
        {...restProps}
      >
        <div className={cls(`${prefixCls}-thumbnail`)}>
          {/* 渐变遮罩 */}
          <div className={cls(`${prefixCls}-thumbnail-gradient`)} />
          {/* 加号图标 */}
          {
            icon || (
              <SparkPlusLine className={cls(`${prefixCls}-thumbnail-icon`)} />
            )
          }
        </div>
      </Dragger>
    </>
  );
};

export default MediaUpload;
