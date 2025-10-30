import React, { useState, useRef, useEffect } from 'react';
import DOMPurify from 'dompurify';

interface ExpandableTextProps {
  text: string;
  maxLines?: number;
  className?: string;
}

const TextHTMLText: React.FC<ExpandableTextProps> = ({
  text,
  maxLines = 4,
  className = '',
}) => {
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const el = textRef.current;
      setIsOverflowing(el.scrollHeight > el.clientHeight);
    }
  }, [text]);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded((prev) => !prev);
  };

  const clampClass = expanded
    ? ''
    : {
        1: 'line-clamp-1',
        2: 'line-clamp-2',
        3: 'line-clamp-3',
        4: 'line-clamp-4',
        5: 'line-clamp-5',
      }[maxLines] || 'line-clamp-3';

  const safeHTML = DOMPurify.sanitize(text);

  return (
    <div className={`relative ${className}`}>
      <div
        ref={textRef}
        className={`text-gray-800 ${clampClass} transition-all`}
        dangerouslySetInnerHTML={{ __html: safeHTML }}
      />
      {isOverflowing && (
        <button
          className="text-text-secondary mt-1 cursor-pointer text-sm"
          onClick={handleToggle}
        >
          {expanded ? 'see less' : 'see more'}
        </button>
      )}
    </div>
  );
};

export default TextHTMLText;
