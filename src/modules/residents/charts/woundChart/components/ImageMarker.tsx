import { useRef } from 'react';
import { BodyDiagram } from '@/interfaces';
import { BodyDiagramLabels } from '@/utils';

interface ImageMarkerProps {
  type: BodyDiagram;
  onSelectPosition?: (x: number, y: number, type: BodyDiagram) => void;
  selectedPosition?: {
    type: BodyDiagram;
    x?: number;
    y?: number;
  };
  clearLocation?: () => void;
  disabled?: boolean;
}
export default function ImageMarker({
  selectedPosition,
  type,
  clearLocation,
  onSelectPosition,
  disabled,
}: ImageMarkerProps) {
  const BodyDigram: Record<BodyDiagram, string> = {
    [BodyDiagram.FRONT]: '/images/body/front.svg',
    [BodyDiagram.BACK]: '/images/body/back.svg',
    [BodyDiagram.LEFT]: '/images/body/left.svg',
    [BodyDiagram?.RIGHT]: '/images/body/right.svg',
    [BodyDiagram.FINGER]: '/images/body/finger.svg',
    [BodyDiagram.ARM]: '/images/body/arm.svg',
    [BodyDiagram.TOE]: '/images/body/toe.svg',
  };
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
        src={BodyDigram[type]}
        alt="Clickable"
        onClick={onClick}
        className={`h-[350px] min-w-[150px] ${disabled ? 'cursor-auto' : 'cursor-crosshair'} object-fill`}
      />
      <div className="text-text-secondary text-center text-xs">
        {BodyDiagramLabels[type]}
      </div>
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
