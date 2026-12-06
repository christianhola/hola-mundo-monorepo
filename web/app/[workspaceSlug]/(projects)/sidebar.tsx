"use client";

import { FC, useRef } from "react";
import { observer } from "mobx-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Plug, Sparkles } from "lucide-react";
// components
import {
  SidebarDropdown,
  SidebarHelpSection,
  SidebarProjectsList,
  SidebarQuickActions,
  SidebarUserMenu,
  SidebarWorkspaceMenu,
} from "@/components/workspace";
// helpers
import { cn } from "@/helpers/common.helper";
// hooks
import { useAppTheme } from "@/hooks/store";
import useOutsideClickDetector from "@/hooks/use-outside-click-detector";
// plane web components
import { SidebarAppSwitcher } from "@/plane-web/components/sidebar";

export interface IAppSidebar {}

export const AppSidebar: FC<IAppSidebar> = observer(() => {
  // router
  const { workspaceSlug } = useParams();
  // store hooks
  const { toggleSidebar, sidebarCollapsed } = useAppTheme();
  // refs
  const ref = useRef<HTMLDivElement>(null);

  useOutsideClickDetector(ref, () => {
    if (sidebarCollapsed === false) {
      if (window.innerWidth < 768) {
        toggleSidebar();
      }
    }
  });

  return (
    <div
      className={cn(
        "fixed inset-y-0 z-20 flex h-full flex-shrink-0 flex-grow-0 flex-col border-r border-custom-sidebar-border-200 bg-custom-sidebar-background-100 duration-300 w-[250px] md:relative md:ml-0",
        {
          "w-[70px] -ml-[250px]": sidebarCollapsed,
        }
      )}
    >
      <div
        ref={ref}
        className={cn("size-full flex flex-col flex-1 p-4 pb-0", {
          "p-2": sidebarCollapsed,
        })}
      >
        <SidebarDropdown />
        <div className="flex-shrink-0 h-4" />
        <SidebarAppSwitcher />
        <Link
          href={workspaceSlug ? `/${workspaceSlug}/ai` : "#"}
          className={cn(
            "flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium text-custom-sidebar-text-200 hover:bg-custom-sidebar-background-90",
            {
              "justify-center px-0": sidebarCollapsed,
            }
          )}
        >
          <Sparkles className="size-4 text-custom-sidebar-text-300" />
          {!sidebarCollapsed && <span>AI</span>}
        </Link>
        <Link
          href={workspaceSlug ? `/${workspaceSlug}/connections` : "#"}
          className={cn(
            "flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium text-custom-sidebar-text-200 hover:bg-custom-sidebar-background-90",
            {
              "justify-center px-0": sidebarCollapsed,
            }
          )}
        >
          <Plug className="size-4 text-custom-sidebar-text-300" />
          {!sidebarCollapsed && <span>Conexiones</span>}
        </Link>
        <SidebarQuickActions />
        <hr
          className={cn("flex-shrink-0 border-custom-sidebar-border-300 h-[0.5px] w-3/5 mx-auto my-2", {
            "opacity-0": !sidebarCollapsed,
          })}
        />
        <SidebarUserMenu />
        <hr
          className={cn("flex-shrink-0 border-custom-sidebar-border-300 h-[0.5px] w-3/5 mx-auto my-2", {
            "opacity-0": !sidebarCollapsed,
          })}
        />
        <SidebarWorkspaceMenu />
        <hr
          className={cn("flex-shrink-0 border-custom-sidebar-border-300 h-[0.5px] w-3/5 mx-auto my-2", {
            "opacity-0": !sidebarCollapsed,
          })}
        />
        <SidebarProjectsList />
        <SidebarHelpSection />
      </div>
    </div>
  );
});
