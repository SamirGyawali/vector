import React from "react";

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Id } from "../../../../convex/_generated/dataModel";
import { useEditor } from "../hooks/use-editor";
import { cn } from "@/lib/utils";
import { useFile } from "@/features/projects/hooks/use-files";
import { Spinner } from "@/components/ui/spinner";
import { FileIcon } from "@react-symbols/icons/utils";
import { XIcon } from "lucide-react";

const Tab = ({
  fileId,
  isFirst,
  projectId,
  isDirty,
}: {
  fileId: Id<"files">;
  isFirst: boolean;
  projectId: Id<"projects">;
  isDirty?: boolean;
}) => {
  const file = useFile(fileId);
  const { activeTabId, previewTabId, setActiveTab, openFile, closeTab } =
    useEditor(projectId);

  const isActive = activeTabId === fileId;
  const isPreview = previewTabId === fileId;
  const fileName = file?.name ?? "Loading...";

  return (
    <div
      onClick={() => setActiveTab(fileId)}
      onDoubleClick={() => openFile(fileId, { pinned: true })}
      className={cn(
        "flex items-center gap-2 h-[35px] pl-2 pr-1.5 cursor-pointer text-muted-foreground group border-y border-x border-transparent hover:bg-accent/30",
        isActive &&
          "bg-background text-foreground border-x-border border-b-background -mb-px drop-shadow",
        isFirst && "border-l-transparent!",
      )}
    >
      {file === undefined ? (
        <Spinner className="text-ring" />
      ) : (
        <FileIcon fileName={fileName} autoAssign className="size-4" />
      )}
      <span className={cn("text-sm whitespace-nowrap", isPreview && "italic")}>
        {fileName}
      </span>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          closeTab(fileId);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            closeTab(fileId); // this is the function from useEditor hook -> useEditorStore
          }
        }}
        className={cn(
          "ml-auto p-0.5 rounded-sm hover:bg-white/10 flex items-center justify-center size-4 shrink-0 opacity-0 group-hover:opacity-100",
          !isDirty && "opacity-0 group-hover:opacity-100",
          !isDirty && isActive && "opacity-100",
        )}
      >
        {isDirty ? (
          <>
            {/* Dirty dot: visible by default on both active & inactive tabs, hidden on hover */}
            <span
              aria-label="unsaved-changes"
              title="unsaved-changes"
              className="size-2 rounded-full bg-foreground/80 group-hover:hidden"
            />
            {/* Close icon: appears on hover so you can close a dirty tab */}
            <XIcon className="size-3.5 hidden group-hover:block" />
          </>
        ) : (
          <XIcon className="size-3.5" />
        )}
      </button>
    </div>
  );
};

export const TopNavigation = ({ projectId }: { projectId: Id<"projects"> }) => {
  const { openTabs, dirtyTabsId } = useEditor(projectId);
  const dirtySet = new Set(dirtyTabsId);

  return (
    <ScrollArea className="flex-1 min-w-0 w-full">
      <nav className="bg-sidebar flex items-center h-[35px] border-b w-max max-w-full">
        {openTabs.map((fileId, index) => (
            <Tab
              key={fileId}
              fileId={fileId}
              isFirst={index === 0}
              projectId={projectId}
              isDirty={dirtySet.has(fileId)}
            />
        ))}
      </nav>
      <ScrollBar orientation="horizontal"/>
    </ScrollArea>
  );
};
