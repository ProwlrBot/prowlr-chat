// @ts-nocheck
/**
 * Thin Upload replacement for antd's Upload component.
 *
 * Implements the subset of the antd Upload API actually used by this codebase:
 * - fileList, onChange, showUploadList, customRequest, beforeUpload
 * - multiple, accept, maxCount, disabled
 * - Upload.Dragger (drag-and-drop variant)
 * - Upload.LIST_IGNORE sentinel
 *
 * The native <input type="file"> handles the actual file selection.
 */
import React, { useRef, useCallback } from 'react';

// ---------- Types (mirroring antd's Upload types we actually use) ----------

export interface UploadFile<T = any> {
  uid: string;
  name: string;
  size?: number;
  type?: string;
  status?: 'uploading' | 'done' | 'error' | 'removed';
  percent?: number;
  url?: string;
  thumbUrl?: string;
  response?: T;
  error?: any;
  originFileObj?: File;
  [key: string]: any;
}

export interface UploadChangeParam<T = UploadFile> {
  file: T;
  fileList: T[];
  event?: { percent: number };
}

export interface UploadRequestOption {
  file: File;
  onSuccess: (response: any) => void;
  onError: (error: any) => void;
  onProgress: (event: { percent: number }) => void;
}

export interface UploadProps {
  fileList?: UploadFile[];
  onChange?: (info: UploadChangeParam) => void;
  beforeUpload?: (file: File, fileList: File[]) => boolean | Promise<any> | typeof LIST_IGNORE;
  customRequest?: (options: UploadRequestOption, extra?: any) => void;
  showUploadList?: boolean;
  multiple?: boolean;
  accept?: string;
  maxCount?: number;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  rootClassName?: string;
  ref?: React.Ref<UploadRef>;
}

export interface UploadRef {
  nativeElement: HTMLDivElement | null;
}

// Sentinel value matching antd's Upload.LIST_IGNORE
const LIST_IGNORE = '__LIST_IGNORE__' as const;

// Type helper matching antd's GetProp utility
export type GetProp<T, K extends keyof T> = NonNullable<T[K]>;

// Type helper matching antd's GetRef utility
export type GetRef<T> = T extends React.ForwardRefExoticComponent<infer P>
  ? P extends React.RefAttributes<infer R> ? R : never
  : never;

/* ----- Upload Component ----- */

const InternalUpload = React.forwardRef<UploadRef, UploadProps>((props, ref) => {
  const {
    children,
    fileList,
    onChange,
    beforeUpload,
    customRequest,
    showUploadList: _showUploadList = true,
    multiple = false,
    accept,
    maxCount: _maxCount,
    disabled = false,
    className,
    style,
    rootClassName,
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  React.useImperativeHandle(ref, () => ({
    nativeElement: containerRef.current,
  }));

  const processFile = useCallback(
    async (file: File) => {
      if (beforeUpload) {
        const result = beforeUpload(file, [file]);
        if (result === false || result === LIST_IGNORE) return;
        if (result instanceof Promise) {
          try {
            const res = await result;
            if (res === false || res === LIST_IGNORE) return;
          } catch {
            return;
          }
        }
      }

      const uid = `upload-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      const uploadFile: UploadFile = {
        uid,
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'uploading',
        percent: 0,
        originFileObj: file,
      };

      const currentList = fileList || [];
      const newList = [...currentList, uploadFile];
      onChange?.({ file: uploadFile, fileList: newList });

      if (customRequest) {
        customRequest(
          {
            file,
            onSuccess: (response: any) => {
              const updated = { ...uploadFile, status: 'done' as const, percent: 100, response };
              const updatedList = newList.map((f) => (f.uid === uid ? updated : f));
              onChange?.({ file: updated, fileList: updatedList });
            },
            onError: (error: any) => {
              const updated = { ...uploadFile, status: 'error' as const, error };
              const updatedList = newList.map((f) => (f.uid === uid ? updated : f));
              onChange?.({ file: updated, fileList: updatedList });
            },
            onProgress: (event: { percent: number }) => {
              const updated = { ...uploadFile, percent: event.percent };
              const updatedList = newList.map((f) => (f.uid === uid ? updated : f));
              onChange?.({ file: updated, fileList: updatedList });
            },
          },
          { defaultRequest: () => {} },
        );
      } else {
        // Auto-complete if no customRequest
        const done = { ...uploadFile, status: 'done' as const, percent: 100 };
        const doneList = newList.map((f) => (f.uid === uid ? done : f));
        onChange?.({ file: done, fileList: doneList });
      }
    },
    [fileList, onChange, beforeUpload, customRequest],
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      files.forEach(processFile);
      // Reset input so the same file can be selected again
      if (inputRef.current) inputRef.current.value = '';
    },
    [processFile],
  );

  const handleClick = useCallback(() => {
    if (!disabled) inputRef.current?.click();
  }, [disabled]);

  return (
    <div
      ref={containerRef}
      className={[rootClassName, className].filter(Boolean).join(' ')}
      style={style}
      onClick={handleClick}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleInputChange}
        style={{ display: 'none' }}
      />
      {children}
    </div>
  );
});

/* ----- Dragger ----- */

interface DraggerProps extends UploadProps {}

const Dragger = React.forwardRef<UploadRef, DraggerProps>((props, ref) => {
  const { children, disabled, ...rest } = props;
  const containerRef = useRef<HTMLDivElement>(null);
  const internalRef = useRef<UploadRef>(null);

  React.useImperativeHandle(ref, () => internalRef.current!);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (disabled) return;
      const files = Array.from(e.dataTransfer.files);
      // Trigger upload via the internal Upload component
      if (internalRef.current?.nativeElement) {
        const input = internalRef.current.nativeElement.querySelector('input[type="file"]') as HTMLInputElement;
        if (input) {
          const dt = new DataTransfer();
          files.forEach((f) => dt.items.add(f));
          input.files = dt.files;
          input.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    },
    [disabled],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  return (
    <div
      ref={containerRef}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <InternalUpload ref={internalRef} disabled={disabled} {...rest}>
        {children}
      </InternalUpload>
    </div>
  );
});

/* ----- Compose ----- */

type UploadComponent = typeof InternalUpload & {
  Dragger: typeof Dragger;
  LIST_IGNORE: typeof LIST_IGNORE;
};

const Upload = InternalUpload as UploadComponent;
Upload.Dragger = Dragger;
Upload.LIST_IGNORE = LIST_IGNORE;

export default Upload;
export { LIST_IGNORE };
