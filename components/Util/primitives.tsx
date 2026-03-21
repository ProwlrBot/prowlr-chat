// @ts-nocheck
/**
 * Plain-React replacements for antd layout & feedback primitives.
 *
 * Every component uses inline styles + CSS variables so consumers do not
 * need Tailwind or any CSS framework.
 */
import React from 'react';

/* ================================================================== */
/*  Flex                                                               */
/* ================================================================== */
export interface FlexProps extends React.HTMLAttributes<HTMLDivElement> {
  gap?: number | string;
  vertical?: boolean;
  align?: React.CSSProperties['alignItems'];
  justify?: React.CSSProperties['justifyContent'];
  wrap?: boolean | React.CSSProperties['flexWrap'];
}

export const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  ({ gap, vertical, align, justify, wrap, style, ...rest }, ref) => (
    <div
      ref={ref}
      style={{
        display: 'flex',
        flexDirection: vertical ? 'column' : undefined,
        gap,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap === true ? 'wrap' : typeof wrap === 'string' ? wrap : undefined,
        ...style,
      }}
      {...rest}
    />
  ),
);
Flex.displayName = 'Flex';

/* ================================================================== */
/*  Space  (horizontal flex with default 8px gap)                      */
/* ================================================================== */
export interface SpaceProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number | string;
  direction?: 'horizontal' | 'vertical';
  wrap?: boolean;
}

export const Space = React.forwardRef<HTMLDivElement, SpaceProps>(
  ({ size = 8, direction = 'horizontal', wrap, style, ...rest }, ref) => (
    <div
      ref={ref}
      style={{
        display: 'inline-flex',
        flexDirection: direction === 'vertical' ? 'column' : 'row',
        gap: size,
        flexWrap: wrap ? 'wrap' : undefined,
        ...style,
      }}
      {...rest}
    />
  ),
);
Space.displayName = 'Space';

/* ================================================================== */
/*  Divider                                                            */
/* ================================================================== */
export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'left' | 'center' | 'right';
}

export const Divider: React.FC<DividerProps> = ({ orientation, children, style, ...rest }) => {
  if (!children) {
    return (
      <hr
        style={{
          border: 'none',
          borderTop: '1px solid var(--pb-border, #f0f0f0)',
          margin: '16px 0',
          ...style,
        }}
        {...(rest as any)}
      />
    );
  }
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        margin: '16px 0',
        color: 'var(--pb-text-secondary, rgba(0,0,0,0.65))',
        fontSize: 14,
        fontWeight: 500,
        whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {orientation !== 'left' && (
        <span style={{ flex: 1, height: 1, background: 'var(--pb-border, #f0f0f0)' }} />
      )}
      {children}
      {orientation !== 'right' && (
        <span style={{ flex: 1, height: 1, background: 'var(--pb-border, #f0f0f0)' }} />
      )}
    </div>
  );
};

/* ================================================================== */
/*  Spin                                                               */
/* ================================================================== */
export interface SpinProps {
  spinning?: boolean;
  size?: 'small' | 'default' | 'large';
  children?: React.ReactNode;
}

export const Spin: React.FC<SpinProps> = ({ spinning = true, children }) => {
  if (!spinning) return <>{children}</>;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg
        viewBox="0 0 1024 1024"
        width="1em"
        height="1em"
        fill="currentColor"
        style={{ animation: 'pb-spin 1s linear infinite' }}
      >
        <path d="M988 548c-19.9 0-36-16.1-36-36 0-59.4-11.6-117-34.6-171.3a440.45 440.45 0 00-94.3-139.9 437.71 437.71 0 00-139.9-94.3C629 83.6 571.4 72 512 72c-19.9 0-36-16.1-36-36s16.1-36 36-36c69.1 0 136.2 13.5 199.3 40.3C772.3 66 827 103 googol874 150c46.9 46.9 83.9 101.8 109.7 162.7 26.7 63.1 40.2 130.2 40.2 199.3.1 19.9-16 36-35.9 36z" />
      </svg>
      <style>{`@keyframes pb-spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  );
};

/* ================================================================== */
/*  Avatar                                                             */
/* ================================================================== */
export interface AvatarProps {
  src?: string;
  alt?: string;
  shape?: 'circle' | 'square';
  size?: number | 'small' | 'default' | 'large';
  icon?: React.ReactNode;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  [key: string]: any;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  shape = 'circle',
  size = 32,
  icon,
  children,
  style,
  className,
  ...rest
}) => {
  const px = typeof size === 'number' ? size : size === 'small' ? 24 : size === 'large' ? 40 : 32;
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: px,
        height: px,
        borderRadius: shape === 'circle' ? '50%' : 4,
        overflow: 'hidden',
        background: 'var(--pb-bg-elevated, #ccc)',
        color: '#fff',
        fontSize: px * 0.5,
        lineHeight: 1,
        flexShrink: 0,
        ...style,
      }}
      {...rest}
    >
      {src ? <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : icon || children}
    </span>
  );
};

/* ================================================================== */
/*  Drawer                                                             */
/* ================================================================== */
export interface DrawerProps {
  open?: boolean;
  onClose?: () => void;
  width?: string | number;
  placement?: 'left' | 'right' | 'top' | 'bottom';
  title?: React.ReactNode;
  closable?: boolean;
  destroyOnHidden?: boolean;
  children?: React.ReactNode;
  styles?: { body?: React.CSSProperties; header?: React.CSSProperties };
}

export const Drawer: React.FC<DrawerProps> = ({
  open,
  onClose,
  width = 378,
  placement = 'right',
  title,
  closable = true,
  destroyOnHidden = false,
  children,
  styles: semanticStyles = {},
}) => {
  if (!open && destroyOnHidden) return null;

  const isHoriz = placement === 'left' || placement === 'right';
  const sizeStyle = isHoriz ? { width } : { height: width };
  const posStyle: React.CSSProperties =
    placement === 'left'
      ? { left: 0, top: 0, bottom: 0 }
      : placement === 'right'
        ? { right: 0, top: 0, bottom: 0 }
        : placement === 'top'
          ? { top: 0, left: 0, right: 0 }
          : { bottom: 0, left: 0, right: 0 };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.45)',
          zIndex: 1000,
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.3s',
        }}
      />
      {/* Panel */}
      <div
        style={{
          position: 'fixed',
          ...posStyle,
          ...sizeStyle,
          background: 'var(--pb-bg-base, #fff)',
          boxShadow: '-6px 0 16px rgba(0,0,0,0.08)',
          zIndex: 1001,
          display: 'flex',
          flexDirection: 'column',
          transform: open
            ? 'none'
            : placement === 'left'
              ? 'translateX(-100%)'
              : placement === 'right'
                ? 'translateX(100%)'
                : placement === 'top'
                  ? 'translateY(-100%)'
                  : 'translateY(100%)',
          transition: 'transform 0.3s',
        }}
      >
        {(title || closable) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 16,
              borderBottom: '1px solid var(--pb-border, #f0f0f0)',
              ...(semanticStyles.header || {}),
            }}
          >
            <div style={{ fontWeight: 500, fontSize: 16 }}>{title}</div>
            {closable && (
              <button
                onClick={onClose}
                style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: 16, padding: 4 }}
              >
                &times;
              </button>
            )}
          </div>
        )}
        <div style={{ flex: 1, overflow: 'auto', padding: 24, ...(semanticStyles.body || {}) }}>
          {children}
        </div>
      </div>
    </>
  );
};

/* ================================================================== */
/*  Modal                                                              */
/* ================================================================== */
export interface ModalProps {
  open?: boolean;
  onCancel?: () => void;
  title?: React.ReactNode;
  footer?: React.ReactNode;
  width?: number | string;
  centered?: boolean;
  closeIcon?: React.ReactNode;
  destroyOnHidden?: boolean;
  transitionName?: string;
  children?: React.ReactNode;
  styles?: { content?: React.CSSProperties };
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onCancel,
  title,
  footer,
  width = 520,
  centered,
  closeIcon,
  destroyOnHidden,
  children,
  styles: semanticStyles = {},
}) => {
  if (!open && destroyOnHidden) return null;
  if (!open) return null;

  return (
    <>
      <div
        onClick={onCancel}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.45)',
          zIndex: 9998,
        }}
      />
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          display: 'flex',
          alignItems: centered ? 'center' : 'flex-start',
          justifyContent: 'center',
          paddingTop: centered ? 0 : 100,
          overflow: 'auto',
        }}
      >
        <div
          style={{
            background: 'var(--pb-bg-base, #fff)',
            borderRadius: 8,
            boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
            width,
            maxWidth: '90vw',
            overflow: 'hidden',
            ...(semanticStyles.content || {}),
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {(title || closeIcon !== undefined) && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 24px',
              }}
            >
              <div style={{ fontWeight: 500, fontSize: 16 }}>{title}</div>
              <span onClick={onCancel} style={{ cursor: 'pointer' }}>
                {closeIcon ?? '\u00d7'}
              </span>
            </div>
          )}
          <div style={{ padding: title ? '0 24px 24px' : 0 }}>{children}</div>
          {footer !== null && footer !== undefined && (
            <div style={{ padding: '10px 16px', textAlign: 'right', borderTop: '1px solid var(--pb-border, #f0f0f0)' }}>
              {footer}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

/* ================================================================== */
/*  Popover (simple)                                                   */
/* ================================================================== */
export interface PopoverProps {
  title?: React.ReactNode;
  content?: React.ReactNode;
  children: React.ReactElement;
  placement?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: 'click' | 'hover';
  styles?: { body?: React.CSSProperties };
}

export const Popover: React.FC<PopoverProps> = ({
  title,
  content,
  children,
  open: controlledOpen,
  onOpenChange,
}) => {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const toggle = () => {
    const next = !isOpen;
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        if (!isControlled) setInternalOpen(false);
        onOpenChange?.(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, isControlled, onOpenChange]);

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      {React.cloneElement(children as React.ReactElement<any>, { onClick: toggle })}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            zIndex: 1050,
            top: '100%',
            left: 0,
            marginTop: 4,
            background: 'var(--pb-bg-base, #fff)',
            border: '1px solid var(--pb-border, #f0f0f0)',
            borderRadius: 8,
            boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
            padding: 12,
            minWidth: 150,
          }}
        >
          {title && <div style={{ fontWeight: 500, marginBottom: 8 }}>{title}</div>}
          {content}
        </div>
      )}
    </div>
  );
};

/* ================================================================== */
/*  Progress (circle)                                                  */
/* ================================================================== */
export interface ProgressProps {
  type?: 'circle' | 'line';
  percent?: number;
  size?: number;
  strokeColor?: string;
  trailColor?: string;
  format?: (percent?: number) => React.ReactNode;
}

export const Progress: React.FC<ProgressProps> = ({
  percent = 0,
  size = 40,
  strokeColor = 'var(--pb-accent, #1677ff)',
  trailColor = 'rgba(0,0,0,0.06)',
  format,
}) => {
  const r = (size - 4) / 2;
  const c = Math.PI * 2 * r;
  const offset = c - (percent / 100) * c;
  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trailColor} strokeWidth={4} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth={4}
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      {format && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.28 }}>
          {format(percent)}
        </div>
      )}
    </div>
  );
};

/* ================================================================== */
/*  Typography helpers                                                 */
/* ================================================================== */
export const Typography = {
  Text: React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement> & { type?: 'secondary' | 'success' | 'warning' | 'danger' }>(
    ({ type, style, ...rest }, ref) => {
      const color =
        type === 'secondary'
          ? 'var(--pb-text-secondary, rgba(0,0,0,0.45))'
          : undefined;
      return <span ref={ref} style={{ color, ...style }} {...rest} />;
    },
  ),
  Title: React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement> & { level?: 1 | 2 | 3 | 4 | 5 }>(
    ({ level = 3, ...rest }, ref) => {
      const Tag = `h${level}` as React.ElementType;
      return <Tag ref={ref as any} {...rest} />;
    },
  ),
};

/* ================================================================== */
/*  Simple Image with preview                                          */
/* ================================================================== */
export interface ImageProps {
  src?: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  fallback?: string;
  preview?: boolean | { rootClassName?: string; transitionName?: string };
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

export const Image: React.FC<ImageProps> & { PreviewGroup: React.FC<{ children: React.ReactNode }> } = Object.assign(
  React.forwardRef<HTMLImageElement, ImageProps>(({ src, alt, width, height, fallback, preview, className, style, ...rest }, ref) => {
    const [error, setError] = React.useState(false);
    const [showPreview, setShowPreview] = React.useState(false);
    const imgSrc = error && fallback ? fallback : src;
    const canPreview = preview !== false;

    return (
      <>
        <img
          ref={ref}
          src={imgSrc}
          alt={alt}
          className={className}
          style={{ cursor: canPreview ? 'pointer' : undefined, width, height, objectFit: 'cover', ...style }}
          onError={() => setError(true)}
          onClick={() => canPreview && setShowPreview(true)}
          {...rest}
        />
        {showPreview && (
          <div
            onClick={() => setShowPreview(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 10000,
              background: 'rgba(0,0,0,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'zoom-out',
            }}
          >
            <img src={imgSrc} alt={alt} style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain' }} />
          </div>
        )}
      </>
    );
  }) as any,
  {
    PreviewGroup: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  },
);

/* ================================================================== */
/*  Button (type-only import replacement)                              */
/* ================================================================== */
export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  type?: 'default' | 'primary' | 'text' | 'link';
  htmlType?: 'button' | 'reset' | 'submit';
  size?: 'small' | 'middle' | 'large';
  shape?: 'default' | 'circle' | 'round';
  icon?: React.ReactNode;
  block?: boolean;
  danger?: boolean;
  loading?: boolean;
  variant?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ type = 'default', size, shape, icon, children, style, ...rest }, ref) => {
    const pad = size === 'small' ? '0 7px' : '4px 15px';
    const h = size === 'small' ? 24 : 32;
    const br = shape === 'circle' ? '50%' : 6;
    const bg =
      type === 'primary'
        ? 'var(--pb-accent, #1677ff)'
        : type === 'text' || type === 'link'
          ? 'transparent'
          : 'var(--pb-bg-base, #fff)';
    const color = type === 'primary' ? '#fff' : 'inherit';
    const border = type === 'text' || type === 'link' ? 'none' : '1px solid var(--pb-border, #d9d9d9)';

    return (
      <button
        ref={ref}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          height: h,
          padding: pad,
          borderRadius: br,
          background: bg,
          color,
          border,
          cursor: rest.disabled ? 'not-allowed' : 'pointer',
          fontSize: 14,
          lineHeight: 1,
          opacity: rest.disabled ? 0.5 : 1,
          ...style,
        }}
        {...rest}
      >
        {icon}
        {children}
      </button>
    );
  },
);
Button.displayName = 'Button';

/* ================================================================== */
/*  Form (minimal — used only in starter OptionsPanel)                 */
/* ================================================================== */
// This is a very thin shim for antd's Form used in the OptionsPanel demo.
// It stores values in state and provides basic field binding.

interface FormInstance {
  getFieldValue: (name: string | string[]) => any;
  getFieldsValue: () => any;
  setFieldsValue: (values: any) => void;
  validateFields: () => Promise<any>;
  setFields: (fields: any[]) => void;
}

const FormContext = React.createContext<{ form: FormInstance } | null>(null);

function useForm(): [FormInstance] {
  const storeRef = React.useRef<Record<string, any>>({});
  const listenersRef = React.useRef<Set<() => void>>(new Set());

  const form = React.useMemo<FormInstance>(() => ({
    getFieldValue(name) {
      if (Array.isArray(name)) {
        let val = storeRef.current;
        for (const k of name) val = val?.[k];
        return val;
      }
      return storeRef.current[name];
    },
    getFieldsValue() {
      return { ...storeRef.current };
    },
    setFieldsValue(values) {
      storeRef.current = deepMerge(storeRef.current, values);
      listenersRef.current.forEach((fn) => fn());
    },
    validateFields() {
      return Promise.resolve({ ...storeRef.current });
    },
    setFields() {},
  }), []);

  return [form];
}

function deepMerge(target: any, source: any): any {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(result[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

interface FormProps extends React.HTMLAttributes<HTMLFormElement> {
  form?: FormInstance;
  layout?: 'horizontal' | 'vertical' | 'inline';
  initialValues?: any;
}

const FormComponent: React.FC<FormProps> & {
  Item: React.FC<FormItemProps>;
  List: React.FC<FormListProps>;
  useForm: typeof useForm;
} = Object.assign(
  ({ form: externalForm, initialValues, children, className, style, ...rest }: FormProps) => {
    const [internalForm] = useForm();
    const form = externalForm || internalForm;

    React.useEffect(() => {
      if (initialValues) form.setFieldsValue(initialValues);
    }, []);

    return (
      <FormContext.Provider value={{ form }}>
        <form className={className} style={style} onSubmit={(e) => e.preventDefault()} {...(rest as any)}>
          {children}
        </form>
      </FormContext.Provider>
    );
  },
  {
    Item: FormItem,
    List: FormList,
    useForm,
  },
);

interface FormItemProps {
  name?: string | (string | number)[];
  label?: React.ReactNode;
  normalize?: (value: any) => any;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

function FormItem({ name, label, normalize, children, style }: FormItemProps) {
  const ctx = React.useContext(FormContext);
  const [, forceUpdate] = React.useReducer((x) => x + 1, 0);

  const getValue = () => {
    if (!ctx || !name) return undefined;
    return ctx.form.getFieldValue(name as any);
  };

  const setValue = (val: any) => {
    if (!ctx || !name) return;
    const path = Array.isArray(name) ? name : [name];
    let obj: any = {};
    let cur = obj;
    for (let i = 0; i < path.length - 1; i++) {
      cur[path[i]] = {};
      cur = cur[path[i]];
    }
    cur[path[path.length - 1]] = normalize ? normalize(val) : val;
    ctx.form.setFieldsValue(obj);
    forceUpdate();
  };

  const value = getValue();

  const child = React.isValidElement(children)
    ? React.cloneElement(children as React.ReactElement<any>, {
        value,
        onChange: (e: any) => {
          const val = e?.target ? e.target.value : e;
          setValue(val);
        },
      })
    : children;

  return (
    <div style={{ marginBottom: 12, ...style }}>
      {label && <div style={{ marginBottom: 4, fontSize: 14 }}>{label}</div>}
      {child}
    </div>
  );
}

interface FormListProps {
  name: string | string[];
  children: (fields: { key: number; name: number }[], operations: { add: (val?: any) => void; remove: (index: number) => void }) => React.ReactNode;
}

function FormList({ name, children }: FormListProps) {
  const ctx = React.useContext(FormContext);
  const [, forceUpdate] = React.useReducer((x) => x + 1, 0);

  const getList = (): any[] => {
    if (!ctx) return [];
    return ctx.form.getFieldValue(name as any) || [];
  };

  const list = getList();
  const fields = list.map((_: any, i: number) => ({ key: i, name: i }));

  const operations = {
    add: (val?: any) => {
      const path = Array.isArray(name) ? name : [name];
      let obj: any = {};
      let cur = obj;
      for (let i = 0; i < path.length - 1; i++) {
        cur[path[i]] = {};
        cur = cur[path[i]];
      }
      cur[path[path.length - 1]] = [...list, val ?? ''];
      ctx?.form.setFieldsValue(obj);
      forceUpdate();
    },
    remove: (index: number) => {
      const path = Array.isArray(name) ? name : [name];
      let obj: any = {};
      let cur = obj;
      for (let i = 0; i < path.length - 1; i++) {
        cur[path[i]] = {};
        cur = cur[path[i]];
      }
      cur[path[path.length - 1]] = list.filter((_: any, i: number) => i !== index);
      ctx?.form.setFieldsValue(obj);
      forceUpdate();
    },
  };

  return <>{children(fields, operations)}</>;
}

export const Form = FormComponent;

/* ================================================================== */
/*  ConfigProvider (no-op — consumer handles theming)                  */
/* ================================================================== */
export const ConfigProvider: React.FC<{ children?: React.ReactNode; [key: string]: any }> = ({ children }) => <>{children}</>;

/* ================================================================== */
/*  Simple form inputs                                                 */
/* ================================================================== */
const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '4px 11px',
  border: '1px solid var(--pb-border, #d9d9d9)',
  borderRadius: 6,
  fontSize: 14,
  lineHeight: '22px',
  outline: 'none',
  background: 'var(--pb-bg-base, #fff)',
  color: 'var(--pb-text-primary, rgba(0,0,0,0.88))',
  boxSizing: 'border-box' as const,
};

export const Input = Object.assign(
  React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
    (props, ref) => <input ref={ref} style={inputStyle} {...props} />,
  ),
  {
    TextArea: React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement> & { rows?: number }>(
      ({ style, ...props }, ref) => <textarea ref={ref} style={{ ...inputStyle, resize: 'vertical', ...style }} {...props} />,
    ),
  },
);

export const InputNumber = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { min?: number; max?: number }>(
  (props, ref) => <input ref={ref} type="number" style={{ ...inputStyle, width: 120 }} {...props} />,
);

export const Select: React.FC<{
  options?: { label: React.ReactNode; value: any }[];
  value?: any;
  onChange?: (value: any) => void;
  style?: React.CSSProperties;
}> = ({ options = [], value, onChange, style }) => (
  <select
    value={value}
    onChange={(e) => onChange?.(e.target.value)}
    style={{ ...inputStyle, ...style }}
  >
    {options.map((opt) => (
      <option key={String(opt.value)} value={opt.value}>
        {opt.label}
      </option>
    ))}
  </select>
);

export const ColorPicker: React.FC<{
  value?: any;
  onChange?: (value: any) => void;
}> = ({ value, onChange }) => {
  const strVal = typeof value === 'string' ? value : value?.toHexString?.() ?? '#1677ff';
  return (
    <input
      type="color"
      value={strVal}
      onChange={(e) => {
        const hex = e.target.value;
        onChange?.({ toHexString: () => hex, toString: () => hex });
      }}
      style={{ width: 32, height: 32, border: 'none', padding: 0, cursor: 'pointer' }}
    />
  );
};
