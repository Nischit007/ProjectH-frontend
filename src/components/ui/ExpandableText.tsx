import React, { useState } from 'react';

interface ExpandableTextProps {
  text: string;
  maxLines?: number;
  className?: string;
}

const ExpandableText: React.FC<ExpandableTextProps> = ({
  text,
  maxLines = 1,
  className = '',
}) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => setExpanded((prev) => !prev);

  return (
    <div
      onMouseLeave={() => setExpanded(false)}
      onClick={handleToggle}
      className={`${expanded ? '' : `line-clamp-${maxLines}`} cursor-pointer transition-all duration-300 ease-in-out ${className} `}
    >
      {text}
    </div>
  );
};

export default ExpandableText;
