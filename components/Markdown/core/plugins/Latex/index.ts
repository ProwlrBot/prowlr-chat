// Native Latex plugin using katex directly — replaces @ant-design/x-markdown/plugins/Latex
import katex from 'katex';
import 'katex/dist/katex.min.css';
import type { TokenizerAndRendererExtension } from 'marked';

const inlineRuleNonStandard =
  /^(?:\${1,2}([^$]{1,10000}?)\${1,2}|\\\(([\s\S]{1,10000}?)\\\)|\\\[((?:\\.|[^\\]){1,10000}?)\\\])/;
const blockRule =
  /^(\${1,2})\n([\s\S]{1,10000}?)\n\1(?:\s*(?:\n|$))|^\\\[((?:\\.|[^\\]){1,10000}?)\\\]/;

function replaceAlign(text: string) {
  return text ? text.replace(/\{align\*\}/g, '{aligned}') : text;
}

function createRenderer(options: object, newlineAfter: boolean) {
  return (token: { text: string; displayMode: boolean }) =>
    katex.renderToString(token.text, {
      ...options,
      displayMode: token.displayMode,
    }) + (newlineAfter ? '\n' : '');
}

function inlineKatex(renderer: Function, replaceAlignStart: boolean): TokenizerAndRendererExtension {
  return {
    name: 'inlineKatex',
    level: 'inline',
    start(src: string) {
      const dollarIndex = src.indexOf('$');
      const parenIndex = src.indexOf('\\(');
      const bracketIndex = src.indexOf('\\[');
      const indices = [dollarIndex, parenIndex, bracketIndex].filter((idx) => idx !== -1);
      return indices.length > 0 ? Math.min(...indices) : undefined;
    },
    tokenizer(src: string) {
      const match = src.match(inlineRuleNonStandard);
      if (!match) return;
      const rawText = (match[1] || match[2] || match[3] || '').trim();
      const text = replaceAlignStart ? replaceAlign(rawText) : rawText;
      return { type: 'inlineKatex', raw: match[0], text, displayMode: true };
    },
    renderer: (token: any) => `<span class="inline-katex">${renderer(token)}</span>`,
  } as TokenizerAndRendererExtension;
}

function blockKatex(renderer: Function, replaceAlignStart: boolean): TokenizerAndRendererExtension {
  return {
    name: 'blockKatex',
    level: 'block',
    tokenizer(src: string) {
      const match = src.match(blockRule);
      if (match) {
        let text = replaceAlign(match[2] || match[3].trim());
        if (replaceAlignStart) text = replaceAlign(text);
        return { type: 'blockKatex', raw: match[0], text, displayMode: true };
      }
    },
    renderer,
  } as TokenizerAndRendererExtension;
}

const Latex = (options?: { katexOptions?: object; replaceAlignStart?: boolean }): TokenizerAndRendererExtension[] => {
  const { replaceAlignStart = true, katexOptions: customKatexOptions } = options || {};
  const katexOptions = {
    output: 'html',
    throwOnError: false,
    ...(customKatexOptions || {}),
  };
  const inlineRenderer = createRenderer(katexOptions, true);
  const blockRenderer = createRenderer(katexOptions, true);
  return [inlineKatex(inlineRenderer, replaceAlignStart), blockKatex(blockRenderer, replaceAlignStart)];
};

export default Latex;
