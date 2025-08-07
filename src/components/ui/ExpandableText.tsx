import React, { useState } from 'react';

interface ExpandableTextProps {
  text: string;
  maxLines?: number;
  className?: string;
}

const ExpandableText: React.FC<ExpandableTextProps> = ({
  text,
  maxLines = 2,
  className = '',
}) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => setExpanded((prev) => !prev);
  const clampClass = expanded
    ? ''
    : {
        1: 'line-clamp-1',
        2: 'line-clamp-2',
        3: 'line-clamp-3',
        4: 'line-clamp-4',
        5: 'line-clamp-5',
      }[maxLines] || 'line-clamp-2';
  return (
    <div
      onMouseLeave={() => setExpanded(false)}
      onClick={handleToggle}
      className={`${clampClass} cursor-pointer transition-all duration-300 ease-in-out ${className} `}
    >
      {text}
    </div>
  );
};

export default ExpandableText;
