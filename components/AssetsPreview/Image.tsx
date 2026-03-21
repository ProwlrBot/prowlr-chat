// @ts-nocheck
import { useProviderContext } from "..";
import { IImage } from "./types";
import { Image } from '../Util/primitives';


export default function (props: IImage) {
  const prefixCls = (useProviderContext() as { getPrefixCls: (s: string) => string }).getPrefixCls('assets-preview-image');
  const { width = 1, height = 1, src } = props;

  return <div className={prefixCls} style={{
    aspectRatio: `${width}/${height}`,
  }}>
    <Image src={src} width={"100%"} height={"100%"} />
  </div>;
}


export function ImagesContainer(props: { children: React.ReactNode }) {
  return <Image.PreviewGroup>{props.children}</Image.PreviewGroup>
}