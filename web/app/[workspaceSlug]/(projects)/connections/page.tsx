"use client";

import { observer } from "mobx-react";
import { useParams, useRouter } from "next/navigation";
// components
import { ConnectionsDirectory } from "@/components/connections/connections-directory";
import { PageHead, AppHeader, ContentWrapper } from "@/components/core";

const ConnectionsPage = observer(() => {
  const { workspaceSlug } = useParams();
  const router = useRouter();

  return (
    <>
      <AppHeader
        header={
          <div className="relative z-[15] flex h-[3.75rem] w-full flex-shrink-0 flex-row items-center gap-x-2 bg-custom-sidebar-background-100 p-4">
            <span className="text-sm font-semibold text-custom-text-100">Conexiones</span>
          </div>
        }
      />
      <ContentWrapper>
        <PageHead title="Conexiones" />
        <div className="w-full max-w-3xl py-8">
          <ConnectionsDirectory
            onOpenDetail={(id) => router.push(`/${workspaceSlug}/connections/${id}`)}
          />
        </div>
      </ContentWrapper>
    </>
  );
});

export default ConnectionsPage;
