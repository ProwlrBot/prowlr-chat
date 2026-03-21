// @ts-nocheck
import { Markdown } from '@prowlrbot/chat';


const content = `Hello, world!`;

export default function () {
  return <Markdown content={content} cursor="underline" />;
}