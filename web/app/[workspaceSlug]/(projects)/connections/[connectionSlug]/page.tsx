"use client";

import { observer } from "mobx-react";
import { useParams, useRouter } from "next/navigation";
// components
import { ConnectionDetail } from "@/components/connections/connection-detail";
import { PageHead, AppHeader, ContentWrapper } from "@/components/core";

const ConnectionDetailPage = observer(() => {
  const { workspaceSlug, connectionSlug } = useParams();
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
        <PageHead title="Conexión" />
        <div className="w-full max-w-3xl py-8">
          <ConnectionDetail
            connectionSlug={connectionSlug as string}
            onBack={() => router.push(`/${workspaceSlug}/connections`)}
            onOpenChat={() => router.push(`/${workspaceSlug}/ai`)}
          />
        </div>
      </ContentWrapper>
    </>
  );
});

export default ConnectionDetailPage;
