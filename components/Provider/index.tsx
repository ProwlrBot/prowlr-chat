import { ConfigContext } from "@prowlrbot/design";
import type { ConfigContextValue } from "@prowlrbot/design";
import React from "react";
import { CustomCardsProvider, CustomCardsContext, useCustomCardsContext } from './CustomCardsProvider';
import { GlobalProvider, GlobalContext, useGlobalContext } from './GlobalProvider';
import type { ProviderProps } from './types';


const SparkChatProvider = (props: ProviderProps) => {
  const { children, cardConfig, markdown } = props;
  return <GlobalProvider markdown={markdown}>
    <CustomCardsProvider cardConfig={cardConfig}>
      {children}
    </CustomCardsProvider>
  </GlobalProvider>
};


export function useProviderContext(): ConfigContextValue {
  return React.useContext(ConfigContext);
}


export default SparkChatProvider;
export {
  useCustomCardsContext,
  CustomCardsProvider,
  useGlobalContext,
  CustomCardsContext,
  GlobalProvider,
  GlobalContext,
  ProviderProps
}
