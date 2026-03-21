// @ts-nocheck
// Native CodeBlock — replaces Bubble/CodeHighlighter/Mermaid from @ant-design/x
// dangerouslySetInnerHTML in MermaidBlock is safe: mermaid renders its own SVG, not user HTML
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useProviderContext } from "@prowlrbot/chat";
import { SparkCopyLine, SparkDownloadLine, SparkTrueLine } from '@agentscope-ai/icons';
import { copy } from '../../../Util/copy';

const LANG_EXT_MAP: Record<string, string> = {
  javascript: 'js', typescript: 'ts', python: 'py', ruby: 'rb',
  rust: 'rs', kotlin: 'kt', csharp: 'cs', markdown: 'md',
  yaml: 'yml', shell: 'sh', bash: 'sh', zsh: 'sh',
  mermaid: 'mmd', jsx: 'jsx', tsx: 'tsx',
};

const prismTheme = {
  ...oneLight,
  'pre[class*="language-"]': {
    ...oneLight['pre[class*="language-"]'],
    margin: 0,
  },
};

function MermaidBlock({ content, header }: { content: string; header?: React.ReactNode }) {
  const { getPrefixCls } = useProviderContext() as { getPrefixCls: (s: string) => string };
  const prefixCls = getPrefixCls('mermaid');
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!content) return;
    let cancelled = false;
    import('mermaid').then(({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, theme: 'default' });
      const id = `mermaid-${Math.random().toString(36).slice(2)}`;
      mermaid
        .render(id, content)
        .then(({ svg: rendered }) => { if (!cancelled) setSvg(rendered); })
        .catch((err) => { if (!cancelled) setError(String(err)); });
    });
    return () => { cancelled = true; };
  }, [content]);

  return (
    <div className={prefixCls}>
      {header && <div className={`${prefixCls}-header`}>{header}</div>}
      {svg
        ? <div className={`${prefixCls}-graph`} dangerouslySetInnerHTML={{ __html: svg }} />
        : <div className={`${prefixCls}-graph`}>
            {!error && <span style={{ opacity: 0.5 }}>Rendering diagram\u2026</span>}
            {error && <pre style={{ color: 'red', fontSize: 12 }}>{error}</pre>}
          </div>
      }
    </div>
  );
}

function CodeHighlighterBlock({ lang, content, header }: { lang: string; content: string; header?: React.ReactNode }) {
  const { getPrefixCls } = useProviderContext() as { getPrefixCls: (s: string) => string };
  const prefixCls = getPrefixCls('codeHighlighter');

  return (
    <div className={prefixCls}>
      {header && <div className={`${prefixCls}-header`}>{header}</div>}
      <div className={`${prefixCls}-code`}>
        <SyntaxHighlighter language={lang || 'text'} style={prismTheme} PreTag="div">
          {content}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

const Code: React.FC<React.HTMLAttributes<HTMLElement> & { className?: string; children?: React.ReactNode }> = (props) => {
  const { className, children } = props;
  const lang = (className?.match(/language-(\w+)/)?.[1] || '').toLowerCase();

  if (typeof children !== 'string') return null;

  const header = <CodeHeader lang={lang} content={children} />;

  if (lang === 'mermaid') {
    return <MermaidBlock content={children} header={header} />;
  }
  return <CodeHighlighterBlock lang={lang} content={children} header={header} />;
};

function CodeHeader({ lang, content }: { lang: string, content: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const { getPrefixCls } = useProviderContext() as { getPrefixCls: (s: string) => string };
  const prefixCls = getPrefixCls('code-header');

  const handleDownload = useCallback(() => {
    const ext = LANG_EXT_MAP[lang] || lang || 'txt';
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  }, [lang, content]);

  const handleCopy = useCallback(() => {
    copy(content).then(() => {
      clearTimeout(timer.current);
      setCopied(true);
      timer.current = setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      console.warn('Copy failed');
    });
  }, [content]);

  return <div className={prefixCls}>
    <div className={`${prefixCls}-lang`}>{lang}</div>
    <div className={`${prefixCls}-actions`}>
      <SparkDownloadLine className={`${prefixCls}-download`} onClick={handleDownload} />
      {copied ? <SparkTrueLine className={`${prefixCls}-copied`} /> : <SparkCopyLine className={`${prefixCls}-icon`} onClick={handleCopy} />}
    </div>
  </div>;
}

export default Code;
