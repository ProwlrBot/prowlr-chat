// @ts-nocheck
import { Space } from '../../Util/primitives';
import { Video } from '@prowlrbot/design';
import { createGlobalStyle } from "../../Util/style";
import { useProviderContext } from '@prowlrbot/chat';

interface VideosProps {
  data: {
    src: string;
    poster?: string;
  }[];
}

export default function Videos(props: VideosProps) {
  const prefixCls = (useProviderContext() as { getPrefixCls: (s: string) => string }).getPrefixCls('bubble-video');

  return <>
    <Style />
    <Space>
      {props.data.map((video, index) => (
        <Video className={prefixCls} key={index} src={video.src} poster={video.poster} controls={true} />
      ))}
    </Space>
  </>
}


const Style = createGlobalStyle`
.${p => p.theme.prefixCls}-bubble-video {
  max-width: 256px;
  max-height: 144px;
  border-radius: 8px;
  border: 1px solid ${p => p.theme.colorBorderSecondary};
  overflow: hidden;
}
`