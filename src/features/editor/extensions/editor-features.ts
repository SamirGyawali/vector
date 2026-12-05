import {
  autocompletion,
  closeBrackets,
  closeBracketsKeymap,
  completionKeymap,
} from "@codemirror/autocomplete";
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from "@codemirror/commands";
import { javascript } from "@codemirror/lang-javascript";
import {
  bracketMatching,
  foldGutter,
  foldKeymap,
  indentOnInput,
} from "@codemirror/language";
import { highlightSelectionMatches, searchKeymap } from "@codemirror/search";
import { EditorState } from "@codemirror/state";
import {
  drawSelection,
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
} from "@codemirror/view";
import { dracula } from "@uiw/codemirror-theme-dracula";
import {
  createConfigurableExtensions,
  DEFAULT_EDITOR_SETTINGS,
} from "./editor-settings";

const editorCustomCss = EditorView.theme({
  "&": {
    outline: "none !important",
    width: "100%",
  },
  ".cm-content": {
    fontFamily: "var(--font-plex-mono), monospace",
    fontSize: "14px",
  },
});

export const customDarchulaEditor = [
  dracula,
  javascript({ typescript: true }),
  ...createConfigurableExtensions(DEFAULT_EDITOR_SETTINGS),
  editorCustomCss,

  // gutter & visuals
  lineNumbers(),
  highlightActiveLineGutter(),
  highlightActiveLine(),
  foldGutter(),
  drawSelection(),

  // editing behaviour
  history(),
  indentOnInput(),
  bracketMatching(),
  closeBrackets(),
  autocompletion(),
  EditorState.allowMultipleSelections.of(true),
  highlightSelectionMatches({ wholeWords: true }),

  // keybindings
  keymap.of([
    ...closeBracketsKeymap,
    ...defaultKeymap,
    ...historyKeymap,
    ...searchKeymap,
    ...foldKeymap,
    ...completionKeymap,
    indentWithTab,
  ]),
];
