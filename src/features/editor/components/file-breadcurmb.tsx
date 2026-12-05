import React from "react";
import { useFilePath } from "@/features/projects/hooks/use-files";
import { Id } from "../../../../convex/_generated/dataModel";
import { useEditor } from "../hooks/use-editor";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { FileIcon } from "@react-symbols/icons/utils";

export const FileBreadcrumbs = ({
  projectId,
}: {
  projectId: Id<"projects">;
}) => {
  const { activeTabId } = useEditor(projectId);
  const filepath = useFilePath(activeTabId);

  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          {filepath?.map((item, index) => {
            const isLast = index === filepath.length - 1;

            return (
              <React.Fragment key={index}>
                <BreadcrumbItem>
                  {isLast ? (
                    <div className="flex items-center gap-1">
                      <FileIcon
                        className="size-4"
                        autoAssign
                        fileName={item.name}
                      />
                      <BreadcrumbPage>{item.name}</BreadcrumbPage>
                    </div>
                  ) : (
                    <BreadcrumbLink href="#">{item.name}</BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </React.Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
};
