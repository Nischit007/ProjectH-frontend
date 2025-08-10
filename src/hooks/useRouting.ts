import { useLocation } from 'react-router';

export default function useRouting() {
  const location = useLocation();

  const getLastSegment = () => {
    const segments = location.pathname.split('/')?.filter(Boolean);
    return segments[segments.length - 1] ?? '';
  };

  return { getLastSegment };
}
