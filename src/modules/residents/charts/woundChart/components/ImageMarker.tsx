import { useRef } from 'react';
import type { BodyDiagram } from '@/interfaces';

interface ImageMarkerProps {
  image: string;
  type: BodyDiagram;
  onSelectPosition?: (x: number, y: number, type: BodyDiagram) => void;
  selectedPosition?: {
    type: BodyDiagram;
    x?: number;
    y?: number;
  };
  clearLocation?: () => void;
}
export default function ImageMarker({
  image,
  selectedPosition,
  type,
  clearLocation,
  onSelectPosition,
}: ImageMarkerProps) {
  const imgRef = useRef<any>(null);
  const onClick = (e: any) => {
    const rect = imgRef.current.getBoundingClientRect();

    // Calculate percentage coordinates
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    typeof onSelectPosition === 'function' && onSelectPosition(x, y, type);
  };
  return (
    <div className="relative">
      <img
        ref={imgRef}
        src={image}
        alt="Clickable"
        onClick={onClick}
        className="h-[350px] w-[150px] cursor-crosshair object-fill"
      />

      {/* Markers */}
      {type === selectedPosition?.type &&
        typeof selectedPosition?.x == 'number' &&
        typeof selectedPosition?.y == 'number' && (
          <div
            onClick={(e) => {
              e?.stopPropagation();
              typeof clearLocation === 'function' && clearLocation();
            }}
            className="cursor-pointer"
            style={{
              position: 'absolute',
              left: selectedPosition?.x - 5,
              top: selectedPosition?.y - 5,
              width: 10,
              height: 10,
              backgroundColor: 'red',
              borderRadius: '50%',
            }}
          />
        )}
    </div>
  );
}
