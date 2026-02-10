import { useEffect, useState } from 'react';

export const useHorizontalScroll = (containerRef) => {
  const [isStart, setIsStart] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const checkScrollPosition = () => {
    const el = containerRef.current;
    if (!el) return;

    setIsStart(el.scrollLeft === 0);
    setIsEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    checkScrollPosition();

    el.addEventListener('scroll', checkScrollPosition);

    return () => el.removeEventListener('scroll', checkScrollPosition);
  }, [containerRef]);

  return { isStart, isEnd };
};
