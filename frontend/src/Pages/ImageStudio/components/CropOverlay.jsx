import React from "react";

const CROP_HANDLES = [
  { id: "nw", className: "-top-1.5 -left-1.5 w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-xs shadow cursor-nwse-resize" },
  { id: "ne", className: "-top-1.5 -right-1.5 w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-xs shadow cursor-nesw-resize" },
  { id: "sw", className: "-bottom-1.5 -left-1.5 w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-xs shadow cursor-nesw-resize" },
  { id: "se", className: "-bottom-1.5 -right-1.5 w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-xs shadow cursor-nwse-resize" },
  { id: "n", className: "-top-1 left-1/2 -translate-x-1/2 w-6 h-2 bg-indigo-500 rounded-full cursor-ns-resize" },
  { id: "s", className: "-bottom-1 left-1/2 -translate-x-1/2 w-6 h-2 bg-indigo-500 rounded-full cursor-ns-resize" },
  { id: "w", className: "-left-1 top-1/2 -translate-y-1/2 w-2 h-6 bg-indigo-500 rounded-full cursor-ew-resize" },
  { id: "e", className: "-right-1 top-1/2 -translate-y-1/2 w-2 h-6 bg-indigo-500 rounded-full cursor-ew-resize" },
];

export default function CropOverlay({
  clientHeight,
  currentClientBox,
  cropWidth,
  cropHeight,
  onPointerDown,
}) {
  const masks = [
    { top: 0, left: 0, right: 0, height: `${Math.max(0, currentClientBox.y)}px` },
    { top: `${Math.min(clientHeight, currentClientBox.y + currentClientBox.h)}px`, left: 0, right: 0, bottom: 0 },
    { top: `${currentClientBox.y}px`, left: 0, width: `${Math.max(0, currentClientBox.x)}px`, height: `${currentClientBox.h}px` },
    { top: `${currentClientBox.y}px`, left: `${currentClientBox.x + currentClientBox.w}px`, right: 0, height: `${currentClientBox.h}px` },
  ];

  return (
    <div
      className="absolute inset-0 z-20 pointer-events-auto touch-none"
      onPointerDown={(e) => onPointerDown("new", e)}
    >
      {masks.map((maskStyle, idx) => (
        <div key={idx} className="absolute bg-slate-950/70" style={maskStyle} />
      ))}

      <div
        onPointerDown={(e) => onPointerDown("move", e)}
        className="absolute border-2 border-indigo-400 border-dashed cursor-move shadow-[0_0_0_1px_rgba(0,0,0,0.5)]"
        style={{
          left: `${currentClientBox.x}px`,
          top: `${currentClientBox.y}px`,
          width: `${currentClientBox.w}px`,
          height: `${currentClientBox.h}px`,
        }}
      >
        <div className="absolute left-1/3 top-0 bottom-0 border-r border-indigo-300/30 pointer-events-none" />
        <div className="absolute left-2/3 top-0 bottom-0 border-r border-indigo-300/30 pointer-events-none" />
        <div className="absolute top-1/3 left-0 right-0 border-b border-indigo-300/30 pointer-events-none" />
        <div className="absolute top-2/3 left-0 right-0 border-b border-indigo-300/30 pointer-events-none" />

        <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-slate-900/90 text-indigo-300 border border-slate-700 text-[10px] font-bold pointer-events-none shadow whitespace-nowrap">
          {Math.round(cropWidth)} &times; {Math.round(cropHeight)} px
        </div>

        {CROP_HANDLES.map((handle) => (
          <div
            key={handle.id}
            onPointerDown={(e) => onPointerDown(handle.id, e)}
            className={`absolute ${handle.className}`}
          />
        ))}
      </div>
    </div>
  );
}
