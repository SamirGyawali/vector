import React, { useEffect, useRef } from "react";
import { EditorView } from "codemirror";
import { customDarchulaEditor } from "../extensions/editor-features";

const CodeEditor = () => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);

  useEffect(() => {
    if (!editorRef.current) return;
    const view = new EditorView({
      doc: "Start document",
      parent: editorRef.current,
      extensions: customDarchulaEditor,
    });

    viewRef.current = view;

    // run when unmounting this codeEditor component
    return () => {
      view.destroy();
    };
    // this area is unreachable. after cleanup function
  }, []);
  return <div className="h-full flex" ref={editorRef}></div>;
};

export default CodeEditor;
