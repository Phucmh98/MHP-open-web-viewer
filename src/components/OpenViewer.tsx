"use client";
import { useEffect, useRef, useState } from "react";
import { InitView } from "mhp-open-viewer";
import { Button } from "@/components/ui/button";
import { Upload, Download, Layers, ScanText } from "lucide-react";

export default function OpenViewer() {
  const initializedRef = useRef(false);
  const viewerRef = useRef<HTMLDivElement>(null);
  const [viewer, setViewer] = useState<InitView | null>(null);

  // Single hidden input ref for both formats
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initViewer = () => {
    if (viewerRef.current) {
      const view = new InitView(viewerRef.current.id);
      setViewer(view);
    }
  };

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    initViewer();
  }, []);

  const handleLoadFile = (file: File) => {
    if (!viewer) return;

    const extension = file.name.split(".").pop()?.toLowerCase();
    if (extension !== "ifc" && extension !== "frag") {
      alert("Please select a valid .ifc or .frag file.");
      return;
    }

    const type = extension === "ifc" ? "IFC" : "frag";

    try {
      viewer.loadModelFile({
        modelId: `${file.name}-${Date.now()}`,
        modelName: file.name,
        file: file,
        typeFile: type,
      });
    } catch (error) {
      console.error(`Failed to load ${type} file:`, error);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      for (let i = 0; i < e.target.files.length; i++) {
        handleLoadFile(e.target.files[i]);
      }
      e.target.value = ""; // Reset so same file can be loaded again
    }
  };

  const handleExportFragments = () => {
    if (viewer) {
      viewer.exportLoadedFragments();
    }
  };
  const handleCheckClashDetection = () => {
    if (viewer) {
      viewer.checkClassDetection();
    }
  };

  return (
    <div className="relative w-full h-full flex overflow-hidden">
      {/* 3D Viewer container */}
      <div ref={viewerRef} id="viewer" className="w-full h-full bg-slate-950" />

      {/* Floating Control Panel */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-background/90 backdrop-blur border border-border p-2 rounded-lg shadow-lg">
        {/* Hidden single file input for both formats */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInput}
          accept=".ifc,.frag"
          multiple
          className="hidden"
        />

        <div className="flex items-center gap-1.5 border-r pr-2 mr-0.5">
          <Layers className="size-4 text-primary" />
          <span className="text-xs font-bold whitespace-nowrap">Viewer</span>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-1"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="size-4" />
          <span>Input File</span>
        </Button>

        <Button
          variant="default"
          size="sm"
          className="flex items-center gap-1"
          onClick={handleExportFragments}
          disabled={!viewer}
        >
          <Download className="size-4" />
          <span>Export FRAG</span>
        </Button>
        <Button
          variant="default"
          size="sm"
          className="flex items-center gap-1"
          onClick={handleCheckClashDetection}
          disabled={!viewer}
        >
          <ScanText className="size-4" />
          <span>Check clash</span>
        </Button>
      </div>
    </div>
  );
}
