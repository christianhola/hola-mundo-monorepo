"use client";

import { ChevronRight } from "lucide-react";

export type ConnectionItem = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

type Props = {
  connection: ConnectionItem;
  onClick?: () => void;
};

export const ConnectionCard = ({ connection, onClick }: Props) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-3 border-b border-custom-border-100 bg-custom-background-100 px-4 py-4 text-left transition-colors hover:bg-custom-background-80"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-custom-background-80">
          {connection.icon.startsWith("/") ? (
            <img src={connection.icon} alt={connection.name} className="h-5 w-5" />
          ) : (
            <span className="text-base">{connection.icon}</span>
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-custom-text-100">{connection.name}</span>
          <span className="text-xs text-custom-text-300 line-clamp-1">{connection.description}</span>
        </div>
      </div>
      <ChevronRight className="h-4 w-4 flex-shrink-0 text-custom-text-400" />
    </button>
  );
};
