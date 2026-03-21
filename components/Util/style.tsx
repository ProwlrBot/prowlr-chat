// @ts-nocheck
/**
 * Thin replacement for antd-style's createGlobalStyle and createStyles.
 *
 * Instead of pulling theme tokens from antd's ConfigProvider we read them
 * from CSS custom-properties that the consumer (ProwlrBot console) is
 * expected to provide.  The `prefixCls` value comes from
 * `@prowlrbot/design`'s ConfigProvider context — the same place it
 * always came from — so class-name generation is unchanged.
 *
 * The template-literal API is intentionally identical to antd-style so
 * existing call-sites compile without changes beyond the import path.
 */
import React, { useLayoutEffect, useId, useMemo, useRef } from 'react';
import { useProviderContext } from '../Provider';

/* ------------------------------------------------------------------ */
/*  Default token map — CSS-variable name ➜ fallback value            */
/* ------------------------------------------------------------------ */
const defaultTokens: Record<string, string> = {
  // Background
  colorBgBase: 'var(--pb-bg-base, #fff)',
  colorBgContainer: 'var(--pb-bg-surface, #fff)',
  colorBgContainerDisabled: 'var(--pb-bg-surface, rgba(0,0,0,0.04))',
  colorFillSecondary: 'var(--pb-bg-elevated, rgba(0,0,0,0.06))',
  colorFillTertiary: 'var(--pb-bg-elevated, rgba(0,0,0,0.04))',
  colorFillQuaternary: 'var(--pb-bg-elevated, rgba(0,0,0,0.02))',

  // Text
  colorText: 'var(--pb-text-primary, rgba(0,0,0,0.88))',
  colorTextSecondary: 'var(--pb-text-secondary, rgba(0,0,0,0.65))',
  colorTextTertiary: 'var(--pb-text-tertiary, rgba(0,0,0,0.45))',
  colorWhite: '#fff',

  // Border
  colorBorder: 'var(--pb-border, #d9d9d9)',
  colorBorderSecondary: 'var(--pb-border, #f0f0f0)',

  // Brand / Accent
  colorPrimary: 'var(--pb-accent, #1677ff)',
  colorPrimaryBg: 'var(--pb-accent-hover, rgba(22,119,255,0.06))',
  colorPrimaryBorder: 'var(--pb-accent, #1677ff)',
  colorPrimaryHover: 'var(--pb-accent-hover, #4096ff)',

  // Semantic
  colorSuccess: 'var(--pb-success, #52c41a)',
  colorError: 'var(--pb-error, #ff4d4f)',
  colorWarning: 'var(--pb-warning, #faad14)',

  // Sizing / Motion
  fontSize: '14',
  lineHeight: '1.5714',
  borderRadius: '6',
  borderRadiusSM: '4',
  borderRadiusLG: '8',
  lineWidth: '1',
  controlHeight: '32',
  paddingXS: '8',
  motionDurationSlow: '0.3s',
  motionEaseOut: 'cubic-bezier(0.215,0.61,0.355,1)',
};

/* ------------------------------------------------------------------ */
/*  Theme object builder                                               */
/* ------------------------------------------------------------------ */
function buildTheme(prefixCls: string) {
  return new Proxy(
    { prefixCls, ...defaultTokens },
    {
      get(target, prop: string) {
        if (prop in target) return (target as any)[prop];
        // Unknown tokens fall back to empty string so template doesn't break
        return '';
      },
    },
  );
}

/* ------------------------------------------------------------------ */
/*  createGlobalStyle                                                  */
/* ------------------------------------------------------------------ */
type TemplateFn = (p: { theme: Record<string, string> }) => string;

/**
 * Drop-in replacement for `import { createGlobalStyle } from 'antd-style'`.
 *
 * Usage is identical: tagged template literal whose interpolations receive
 * `{ theme }`.
 */
export function createGlobalStyle(
  strings: TemplateStringsArray,
  ...fns: TemplateFn[]
): React.FC {
  function StyleInjector() {
    const { getPrefixCls } = useProviderContext() as { getPrefixCls: (s: string) => string };
    const prefixCls = getPrefixCls('');
    // strip trailing dash that getPrefixCls('') might produce
    const prefix = prefixCls.replace(/-$/, '');
    const theme = useMemo(() => buildTheme(prefix), [prefix]);
    const id = useId();
    const styleRef = useRef<HTMLStyleElement | null>(null);

    const css = useMemo(() => {
      return strings.reduce((acc, str, i) => {
        const fn = fns[i];
        return acc + str + (fn ? fn({ theme }) : '');
      }, '');
    }, [theme]);

    useLayoutEffect(() => {
      let el = styleRef.current;
      if (!el) {
        el = document.createElement('style');
        el.setAttribute('data-pb-style', id);
        document.head.appendChild(el);
        styleRef.current = el;
      }
      el.textContent = css;
      return () => {
        el?.parentNode?.removeChild(el);
        styleRef.current = null;
      };
    }, [css, id]);

    return null;
  }

  return StyleInjector;
}

/* ------------------------------------------------------------------ */
/*  createStyles                                                       */
/* ------------------------------------------------------------------ */
type CSSObject = React.CSSProperties & Record<string, any>;
type StylesFactory<T extends Record<string, any>> = (ctx: {
  css: (strings: TemplateStringsArray, ...values: any[]) => string;
  token: Record<string, string>;
}) => T;

/**
 * Drop-in replacement for `import { createStyles } from 'antd-style'`.
 *
 * Returns a `useStyles` hook whose `styles` object contains class names
 * mapped to injected CSS.
 */
export function createStyles<T extends Record<string, string | CSSObject>>(
  factory: StylesFactory<T>,
): () => { styles: Record<keyof T, string> } {
  // Simple identity tagged-template function for the `css` helper
  const cssTag = (strings: TemplateStringsArray, ...values: any[]) =>
    strings.reduce((acc, str, i) => acc + str + (values[i] ?? ''), '');

  return function useStyles() {
    const { getPrefixCls } = useProviderContext() as { getPrefixCls: (s: string) => string };
    const prefix = (getPrefixCls('') || '').replace(/-$/, '');
    const token = useMemo(() => buildTheme(prefix), [prefix]);
    const id = useId();
    const styleRef = useRef<HTMLStyleElement | null>(null);

    const { classMap, cssText } = useMemo(() => {
      const raw = factory({ css: cssTag, token });
      const entries = Object.entries(raw);
      const classMap: Record<string, string> = {};
      let css = '';

      for (const [key, value] of entries) {
        const className = `pb-${key}-${id.replace(/:/g, '')}`;
        classMap[key] = className;
        if (typeof value === 'string') {
          css += `.${className} { ${value} }\n`;
        } else if (typeof value === 'object') {
          const props = Object.entries(value)
            .map(([k, v]) => {
              const kebab = k.replace(/([A-Z])/g, '-$1').toLowerCase();
              return `${kebab}: ${v}`;
            })
            .join('; ');
          css += `.${className} { ${props} }\n`;
        }
      }
      return { classMap, cssText: css };
    }, [token, id]);

    useLayoutEffect(() => {
      let el = styleRef.current;
      if (!el) {
        el = document.createElement('style');
        el.setAttribute('data-pb-cs', id);
        document.head.appendChild(el);
        styleRef.current = el;
      }
      el.textContent = cssText;
      return () => {
        el?.parentNode?.removeChild(el);
        styleRef.current = null;
      };
    }, [cssText, id]);

    return { styles: classMap } as { styles: Record<keyof T, string> };
  };
}
