"use client";
import dynamic from "next/dynamic";

const OpenViewer = dynamic(() => import("../components/OpenViewer"), {
  ssr: false,
});

export default function Home() {
  return (
    <div className="w-full h-full relative">
      <OpenViewer />
    </div>
  );
}
