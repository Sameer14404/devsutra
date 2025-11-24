import { useState } from "react";
import { ChevronDown, ChevronRight, Folder, FileCode } from "lucide-react";

export default function Sidebar() {
  const [openFolder, setOpenFolder] = useState({
    src: true,
    components: true,
    pages: false,
    public: false,
  });

  return (
    <div className="w-64 h-full bg-[#1e1e1e] border-r border-[#333] text-gray-200">
      <div className="p-2 text-xs font-semibold text-gray-400">EXPLORER</div>

      {/* SRC Folder */}
      <div>
        <button
          onClick={() =>
            setOpenFolder((prev) => ({ ...prev, src: !prev.src }))
          }
          className="flex items-center gap-1 px-2 py-1 hover:bg-[#2a2a2a] w-full text-left"
        >
          {openFolder.src ? (
            <ChevronDown size={14} />
          ) : (
            <ChevronRight size={14} />
          )}
          <Folder size={14} className="text-yellow-400" />
          <span>src</span>
        </button>

        {openFolder.src && (
          <div className="pl-6">
            {/* components folder */}
            <button
              onClick={() =>
                setOpenFolder((prev) => ({
                  ...prev,
                  components: !prev.components,
                }))
              }
              className="flex items-center gap-1 px-2 py-1 hover:bg-[#2a2a2a] w-full text-left"
            >
              {openFolder.components ? (
                <ChevronDown size={14} />
              ) : (
                <ChevronRight size={14} />
              )}
              <Folder size={14} className="text-yellow-400" />
              <span>components</span>
            </button>

            {openFolder.components && (
              <div className="pl-6">
                <FileItem name="App.tsx" />
                <FileItem name="Header.tsx" />
                <FileItem name="Sidebar.tsx" />
              </div>
            )}

            {/* pages folder */}
            <button
              onClick={() =>
                setOpenFolder((prev) => ({
                  ...prev,
                  pages: !prev.pages,
                }))
              }
              className="flex items-center gap-1 px-2 py-1 hover:bg-[#2a2a2a] w-full text-left"
            >
              {openFolder.pages ? (
                <ChevronDown size={14} />
              ) : (
                <ChevronRight size={14} />
              )}
              <Folder size={14} className="text-yellow-400" />
              <span>pages</span>
            </button>

            {openFolder.pages && (
              <div className="pl-6">
                <FileItem name="Index.tsx" />
                <FileItem name="About.tsx" />
              </div>
            )}

            <FileItem name="main.tsx" />
            <FileItem name="index.css" />
          </div>
        )}
      </div>

      {/* Public Folder */}
      <button
        onClick={() =>
          setOpenFolder((prev) => ({ ...prev, public: !prev.public }))
        }
        className="flex items-center gap-1 px-2 py-1 hover:bg-[#2a2a2a] w-full text-left"
      >
        {openFolder.public ? (
          <ChevronDown size={14} />
        ) : (
          <ChevronRight size={14} />
        )}
        <Folder size={14} className="text-yellow-400" />
        <span>public</span>
      </button>

      {openFolder.public && (
        <div className="pl-6">
          <FileItem name="logo.svg" />
          <FileItem name="favicon.ico" />
        </div>
      )}

      <FileItem name="package.json" />
      <FileItem name="tsconfig.json" />
      <FileItem name="README.md" />
    </div>
  );
}

// Small file row component
function FileItem({ name }) {
  return (
    <div className="flex items-center gap-1 px-2 py-1 hover:bg-[#2a2a2a] rounded cursor-pointer">
      <FileCode size={14} className="text-gray-300" />
      <span className="text-sm">{name}</span>
    </div>
  );
}
