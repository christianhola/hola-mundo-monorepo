"use client";

import React, { useEffect } from "react";
import { observer } from "mobx-react";
import { useParams } from "next/navigation";
import useSWR from "swr";
// ui
import { Breadcrumbs, ContrastIcon } from "@plane/ui";
// types
import type { ICycle } from "@plane/types";
// components
import { BreadcrumbLink } from "@/components/common";
import { PageHead } from "@/components/core";
// helpers
import { cn } from "@/helpers/common.helper";
// hooks
import { useWorkspace, useCycle } from "@/hooks/store";

const isActiveCycle = (cycle: ICycle) =>
  cycle.status === "current";

export const WorkspaceActiveCycles = observer(() => {
  const { workspaceSlug } = useParams();
  const slug = (workspaceSlug as string) || "";

  const { currentWorkspace } = useWorkspace();
  const { cycleMap, fetchWorkspaceCycles } = useCycle();

  useSWR(
    slug ? `WORKSPACE_CYCLES_${slug}` : null,
    slug ? () => fetchWorkspaceCycles(slug) : null,
    { revalidateIfStale: false, revalidateOnFocus: false }
  );

  const cycles = Object.values(cycleMap || {}).filter((c): c is ICycle => !!c);

  const activeCycles = cycles.filter(isActiveCycle);

  const pageTitle = currentWorkspace?.name
    ? `${currentWorkspace.name} - Active Cycles`
    : undefined;

  return (
    <>
      <PageHead title={pageTitle} />
      <div className="vertical-scrollbar scrollbar-lg flex h-full flex-col gap-6 px-8 pt-8">
        <div className="flex items-center gap-2">
          <Breadcrumbs>
            <Breadcrumbs.BreadcrumbItem
              type="text"
              link={
                <BreadcrumbLink
                  label="Active Cycles"
                  icon={<ContrastIcon className="h-4 w-4 text-custom-text-300 rotate-180" />}
                />
              }
            />
          </Breadcrumbs>
        </div>

        {activeCycles.length === 0 ? (
          <div className="flex h-64 items-center justify-center rounded-md bg-custom-background-80">
            <p className="text-sm text-custom-text-300">No hay ciclos activos en este workspace.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 pb-8 lg:grid-cols-2 xl:grid-cols-3">
            {activeCycles.map((cycle) => {
              const total = cycle.total_issues ?? 0;
              const completed = cycle.completed_issues ?? 0;
              const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
              return (
                <div
                  key={cycle.id}
                  className="flex min-h-32 w-full flex-col gap-3 rounded-md bg-custom-background-80 p-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-custom-text-100">{cycle.name}</h3>
                    <span className="text-xs text-custom-text-300">{cycle.status}</span>
                  </div>
                  {cycle.start_date && cycle.end_date && (
                    <p className="text-xs text-custom-text-300">
                      {cycle.start_date} → {cycle.end_date}
                    </p>
                  )}
                  <div className="flex items-center gap-2 text-xs text-custom-text-300">
                    <span>Total: {total}</span>
                    <span>·</span>
                    <span>Completados: {completed}</span>
                    <span>·</span>
                    <span>En progreso: {cycle.started_issues ?? 0}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-custom-background-100">
                    <div
                      className="h-full bg-custom-primary-100"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
});