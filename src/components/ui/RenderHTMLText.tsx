import React, { useState } from 'react';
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

  const safeHTML = DOMPurify.sanitize(text);

  return (
    <div
      onClick={handleToggle}
      onMouseLeave={() => setExpanded(false)}
      dangerouslySetInnerHTML={{ __html: safeHTML }}
      className={`${clampClass} cursor-pointer transition-all duration-300 ease-in-out ${className} `}
    />
  );
};

export default TextHTMLText;
