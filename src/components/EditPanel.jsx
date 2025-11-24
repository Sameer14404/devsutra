import Editor from "@monaco-editor/react";

export const CodeEditorPane = () => {
  return (
    <div className="flex-1 bg-[#1e1e1e] border-l border-border overflow-hidden">
      <Editor
        height="100%"
        language="javascript"
        value={`// Start coding...\nconsole.log("Hello, DevSutra!");`}
        theme="vs-dark"
        options={{
          minimap: { enabled: true },
          fontSize: 14,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          smoothScrolling: true,
          tabSize: 2,
          wordWrap: "on",
        }}
      />
    </div>
  );
};
