"use client";

import { observer } from "mobx-react";
// components
import { AIChatBox } from "@/components/ai/ai-chat-box";
import { PageHead, AppHeader, ContentWrapper } from "@/components/core";
import { WorkspaceDashboardView } from "@/components/page-views";
// hooks
import { useWorkspace } from "@/hooks/store";
// local components
import { WorkspaceDashboardHeader } from "./header";

const WorkspaceDashboardPage = observer(() => {
  const { currentWorkspace } = useWorkspace();
  // derived values
  const pageTitle = currentWorkspace?.name ? `${currentWorkspace?.name} - Home` : undefined;

  return (
    <>
      <AppHeader header={<WorkspaceDashboardHeader />} />
      <ContentWrapper>
        <PageHead title={pageTitle} />
        <div className="w-full max-w-3xl py-4">
          <AIChatBox />
        </div>
        <WorkspaceDashboardView />
      </ContentWrapper>
    </>
  );
});

export default WorkspaceDashboardPage;
