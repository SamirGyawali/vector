import { useCallback } from "react";
import { Id } from "../../../../convex/_generated/dataModel";
import { useEditorStore } from "../store/use-editor-store";

/**
 *  project-scoped adapter/facade around Zustand store (useEditorStore).
 *  Instead of forcing every component (Tab, TopNavigation, Editor, etc.)
 *  to pass projectId into every single Zustand acton and subscribe directly to
 *  the raw store, useEditor(projectId) bundles it all up cleanly for one specific project.
 */
export const useEditor = (projectId: Id<"projects">) => {
  // subscribe to actual data, triggers re-render when tabstate changes
  const tabState = useEditorStore((state) => state.getTabState(projectId));

  const openFile = useCallback(
    (fileId: Id<"files">, options: { pinned: boolean }) => {
      useEditorStore.getState().openFile(projectId, fileId, options);
    },
    [projectId],
  );

  const closeTab = useCallback(
    (fileId: Id<"files">) => {
      useEditorStore.getState().closeTab(projectId, fileId);
    },
    [projectId],
  );

  const closeAllTabs = useCallback(() => {
    useEditorStore.getState().closeAllTab(projectId);
  }, [projectId]);

  const setActiveTab = useCallback(
    (fileId: Id<"files">) => {
      useEditorStore.getState().setActiveTab(projectId, fileId);
    },
    [projectId],
  );

  return {
    openTabs: tabState.openTabs,
    activeTabId: tabState.activeTabId,
    previewTabId: tabState.previewTabId,
    dirtyTabsId: tabState.dirtyTabs,
    openFile,
    closeTab,
    closeAllTabs,
    setActiveTab,
  };
};
