import { useFile } from "@/features/projects/hooks/use-files";
import { Id } from "../../../../convex/_generated/dataModel";
import { useEditor } from "../hooks/use-editor";
import { FileBreadcrumbs } from "./file-breadcurmb";
import { TopNavigation } from "./top-navigation";
import CodeEditor from "./code-editor";

export const EditorView = ({ projectId }: { projectId: Id<"projects"> }) => {
  const { activeTabId } = useEditor(projectId);
  const activeFile = useFile(activeTabId);
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center">
        <TopNavigation projectId={projectId} />
      </div>
      <div className="ml-3">
        {activeTabId && <FileBreadcrumbs projectId={projectId} />}
      </div>
      <div className="flex-1 min-h-0 rounded-b-md">
        {!activeFile && (
          <div className="size-full flex items-center justify-center">
            <span className="opacity-80">
              Select Item from File Explorer to get started.
            </span>
          </div>
        )}
        {activeFile && <CodeEditor />}
      </div>
      <div className="bg-red-500"></div>
    </div>
  );
};
