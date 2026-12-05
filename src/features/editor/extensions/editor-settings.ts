import { Compartment } from "@codemirror/state";
import { EditorView } from "codemirror";

export interface EditorSettings {
  fontSize: number;
  tabSize: number;
  lineWrap: boolean;
}

export const DEFAULT_EDITOR_SETTINGS: EditorSettings = {
  fontSize: 14,
  tabSize: 2,
  lineWrap: false,
};

// compartments so settings can change live without recreating EditorView
export const fontSizeCompartment = new Compartment();
export const lineWrapCompartment = new Compartment();

export function createFontSizeExtension(fontSize: number) {
  return EditorView.theme({
    // target "&", the root of .cm-editor element, to set fontsize in px
    "&": {
      fontSize: `${fontSize}px`,
    },
  });
}

export function createLineWrapExtension(lineWrap: boolean) {
  return lineWrap ? EditorView.lineWrapping : [];
}

// helper to build the initial configurable extensions for the editor
export function createConfigurableExtensions(
  settings: EditorSettings = DEFAULT_EDITOR_SETTINGS,
) {
  return [
    fontSizeCompartment.of(createFontSizeExtension(settings.fontSize)),
    lineWrapCompartment.of(createLineWrapExtension(settings.lineWrap)),
  ];
}
