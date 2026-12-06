"use client";

import { observer } from "mobx-react";
// components
import { AIChatBox } from "@/components/ai/ai-chat-box";
import { PageHead, AppHeader, ContentWrapper } from "@/components/core";

const AIChatPage = observer(() => (
  <>
    <AppHeader
      header={
        <div className="relative z-[15] flex h-[3.75rem] w-full flex-shrink-0 flex-row items-center gap-x-2 bg-custom-sidebar-background-100 p-4">
          <span className="text-sm font-semibold text-custom-text-100">AI Chat</span>
        </div>
      }
    />
    <ContentWrapper>
      <PageHead title="AI Chat" />
      <div className="w-full max-w-3xl py-8">
        <AIChatBox />
      </div>
    </ContentWrapper>
  </>
));

export default AIChatPage;
