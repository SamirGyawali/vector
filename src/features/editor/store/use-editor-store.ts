import { Id } from "../../../../convex/_generated/dataModel";
import { create } from "zustand";

interface TabState {
  openTabs: Id<"files">[];
  activeTabId: Id<"files"> | null;
  previewTabId: Id<"files"> | null;
  dirtyTabs: Id<"files">[];
}

// a stable referemce, new object triggers rerender in zustand,
// so, a stable reference for the fallback. to prevent infinite loop
const defaultTabState: TabState = {
  openTabs: [],
  activeTabId: null,
  previewTabId: null,
  dirtyTabs: [],
};

interface EditorStore {
  tabs: Map<Id<"projects">, TabState>;

  getTabState: (projectId: Id<"projects">) => TabState;
  openFile: (
    projectId: Id<"projects">,
    fileId: Id<"files">,
    options: { pinned: boolean },
  ) => void;
  closeTab: (projectId: Id<"projects">, fileId: Id<"files">) => void;
  closeAllTab: (projectId: Id<"projects">) => void;
  setActiveTab: (projectId: Id<"projects">, fileId: Id<"files">) => void;
  setFileDirty: (
    projectId: Id<"projects">,
    fileId: Id<"files">,
    isDirty: boolean,
  ) => void;
  clearDirtyFiles: (projectId: Id<"projects">) => void;
}

export const useEditorStore = create<EditorStore>()((set, get) => ({
  tabs: new Map(),

  getTabState: (projectId) => {
    return get().tabs.get(projectId) ?? defaultTabState;
  },
  openFile: (projectId, fileId, { pinned }) => {
    const tabs = new Map(get().tabs);
    const state = tabs.get(projectId) ?? defaultTabState;
    const { openTabs, previewTabId, dirtyTabs } = state;
    const isOpen = openTabs.includes(fileId);

    if (!isOpen && !pinned) {
      const hasPreview = previewTabId && openTabs.includes(previewTabId);
      const newTabs = hasPreview
        ? openTabs.map((id) => (id === previewTabId ? fileId : id))
        : [...openTabs, fileId];

      tabs.set(projectId, {
        openTabs: newTabs,
        activeTabId: fileId,
        previewTabId: fileId,
        dirtyTabs: [...dirtyTabs],
      });
      set({ tabs });
      return;
    }

    // case2: opening as pinned - add new tab
    if (!isOpen && pinned) {
      tabs.set(projectId, {
        ...state,
        openTabs: [...openTabs, fileId],
        activeTabId: fileId,
      });
      set({ tabs });
      return;
    }

    //case3: file already open - just activate (and pin if double-clicked)
    const shouldPin = pinned && (previewTabId === fileId); // in js, percedence: === > &&
    tabs.set(projectId, {
      ...state,
      activeTabId: fileId,
      previewTabId: shouldPin ? null : previewTabId,
    });
    set({ tabs });
  },
  closeTab: (projectId, fileId) => {
    const tabs = new Map(get().tabs);
    const state = tabs.get(projectId) ?? defaultTabState;
    const { openTabs, activeTabId, previewTabId, dirtyTabs } = state;

    const RemovedTabIndex = openTabs.indexOf(fileId);
    if (RemovedTabIndex === -1) return;

    // first remove that tab from activeTab list
    const newTabs = openTabs.filter((id) => id !== fileId);
    let newActiveTabId = activeTabId;

    // where to shift focus when the tab is closed. it's little confusing at first
    if (activeTabId === fileId) {
      if (newTabs.length === 0) {
        newActiveTabId = null;
      } else if (RemovedTabIndex >= newTabs.length) {
        newActiveTabId = newTabs[newTabs.length - 1];
      } else {
        newActiveTabId = newTabs[RemovedTabIndex];
      }
    }
    const nextDirtyTabs = dirtyTabs.filter((id) => id !== fileId);

    tabs.set(projectId, {
      ...state,
      openTabs: newTabs,
      activeTabId: newActiveTabId,
      previewTabId: previewTabId === fileId ? null : previewTabId,
      dirtyTabs: nextDirtyTabs,
    });
    set({ tabs });
  },
  closeAllTab: (projectId) => {
    const tabs = new Map(get().tabs);
    tabs.set(projectId, defaultTabState);
    set({ tabs });
  },
  setActiveTab: (projectId, fileId) => {
    const tabs = new Map(get().tabs);
    const state = tabs.get(projectId) ?? defaultTabState;
    tabs.set(projectId, { ...state, activeTabId: fileId });
    set({ tabs });
  },
  setFileDirty: (projectId, fileId, isDirty) => {
    set((state) => {
      const nextTabs = new Map(state.tabs);
      const current = nextTabs.get(projectId) ?? defaultTabState;
      const exists = current.dirtyTabs.includes(fileId);

      let nextDirty = current.dirtyTabs;
      if (isDirty && !exists) {
        nextDirty = [...current.dirtyTabs, fileId];
      } else if (!isDirty && exists) {
        nextDirty = current.dirtyTabs.filter((id) => id !== fileId);
      }

      nextTabs.set(projectId, {
        ...current,
        dirtyTabs: nextDirty,
      });

      return { tabs: nextTabs };
    });
  },
  clearDirtyFiles: (projectId) => {
    // to do
    // to do: in ( active editor not in this funciton ), fetch the file content from db, and if the content from db and
    // files local content if it's same then no dirty else it's dirty. handle like this. this prevent race conditions and
    // problem regarding constant checking if the file is dirty or not. as gemini suggested
  },
}));
