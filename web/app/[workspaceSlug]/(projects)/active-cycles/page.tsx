"use client";

import { observer } from "mobx-react";
// components
import { PageHead } from "@/components/core";
import { WorkspaceActiveCycles } from "@/components/workspace/workspace-active-cycles";
// hooks
import { useWorkspace } from "@/hooks/store";

const WorkspaceActiveCyclesPage = observer(() => {
  const { currentWorkspace } = useWorkspace();
  const pageTitle = currentWorkspace?.name ? `${currentWorkspace?.name} - Active Cycles` : undefined;

  return (
    <>
      <PageHead title={pageTitle} />
      <WorkspaceActiveCycles />
    </>
  );
});

export default WorkspaceActiveCyclesPage;
