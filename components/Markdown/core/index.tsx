// Native XMarkdown replacement — uses marked + dompurify + html-react-parser
// Replaces @ant-design/x-markdown
import React, { useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import parse, { domToReact, attributesToProps } from 'html-react-parser';
import type { InnerMarkdownXProps } from '../types';
import Styles from '../styles';
import useCursorContent from './hooks/useCursorContent';

function buildHtml(content: string, config: any, dompurifyConfig: any): string {
  try {
    const html = marked(content, { async: false, ...config }) as string;
    return DOMPurify.sanitize(html, {
      ADD_TAGS: ['custom-cursor', 'citation'],
      ...dompurifyConfig,
    });
  } catch (e) {
    return '';
  }
}

function buildReplaceOptions(components: Record<string, React.ComponentType<any>> | undefined, openLinksInNewTab?: boolean) {
  if (!components && !openLinksInNewTab) return undefined;

  return {
    replace(domNode: any) {
      if (domNode.type !== 'tag') return;

      const tagName = domNode.name as string;

      // Inject target="_blank" on anchor tags
      if (tagName === 'a' && openLinksInNewTab) {
        const props = attributesToProps(domNode.attribs || {});
        if (components?.a) {
          const Comp = components.a as React.ComponentType<any>;
          return <Comp {...props}>{domToReact(domNode.children, buildReplaceOptions(components, false))}</Comp>;
        }
        return (
          <a {...props} target="_blank" rel="noopener noreferrer">
            {domToReact(domNode.children, buildReplaceOptions(components, false))}
          </a>
        );
      }

      // Map custom/standard tags to components
      if (components && tagName in components) {
        const Comp = components[tagName] as React.ComponentType<any>;
        const props = attributesToProps(domNode.attribs || {});
        const children = domToReact(domNode.children, buildReplaceOptions(components, openLinksInNewTab));
        return <Comp {...props}>{children}</Comp>;
      }
    },
  };
}

export default function NativeXMarkdown(props: InnerMarkdownXProps) {
  const {
    content: originalContent,
    cursor,
    animation,
    config,
    components,
    dompurifyConfig,
    openLinksInNewTab,
    className,
    style,
    ...rest
  } = props;

  const content = useCursorContent({ cursor, content: originalContent, animation });

  const htmlString = useMemo(
    () => buildHtml(content || '', config || {}, dompurifyConfig || {}),
    [content, config, dompurifyConfig],
  );

  const replaceOptions = useMemo(
    () => buildReplaceOptions(components, openLinksInNewTab),
    [components, openLinksInNewTab],
  );

  const rendered = useMemo(
    () => (htmlString ? parse(htmlString, replaceOptions) : null),
    [htmlString, replaceOptions],
  );

  if (!content) return null;

  return (
    <>
      <Styles />
      <div className={['x-markdown', className].filter(Boolean).join(' ')} style={style} {...rest}>
        {rendered}
      </div>
    </>
  );
}
