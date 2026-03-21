// @ts-nocheck

import type { ButtonProps } from '../../Util/primitives';
import * as React from 'react';
import ActionButton from './ActionButton';

function ClearButton(props: ButtonProps, ref: React.Ref<HTMLButtonElement>) {
  return <ActionButton icon={<span style={{ fontSize: 14 }}>✖</span>} {...props} action="onClear" ref={ref} />;
}

export default React.forwardRef(ClearButton);
