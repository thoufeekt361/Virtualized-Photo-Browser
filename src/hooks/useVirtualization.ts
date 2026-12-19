import { useEffect, useMemo, useState } from 'react';

interface VirtualizationOptions {
  itemCount: number;
  columns: number;
  rowHeight: number;
  overscan?: number;
}

export function useVirtualization({
  itemCount,
  columns,
  rowHeight,
  overscan = 3,
}: VirtualizationOptions) {
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(
    typeof window === 'undefined' ? 800 : window.innerHeight,
  );

  useEffect(() => {
    const updateViewport = () => setViewportHeight(window.innerHeight);
    const updateScroll = () => setScrollTop(window.scrollY);

    window.addEventListener('resize', updateViewport);
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateViewport();
    updateScroll();

    return () => {
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('scroll', updateScroll);
    };
  }, []);

  const layout = useMemo(() => {
    const totalRows = Math.ceil(itemCount / columns);
    const firstVisibleRow = Math.max(
      0,
      Math.floor(Math.max(0, scrollTop - 280) / rowHeight) - overscan,
    );
    const visibleRowCount = Math.ceil(viewportHeight / rowHeight) + overscan * 2;
    const lastVisibleRow = Math.min(totalRows, firstVisibleRow + visibleRowCount);

    return {
      startIndex: firstVisibleRow * columns,
      endIndex: Math.min(itemCount, lastVisibleRow * columns),
      totalHeight: totalRows * rowHeight,
      offsetTop: firstVisibleRow * rowHeight,
    };
  }, [columns, itemCount, overscan, rowHeight, scrollTop, viewportHeight]);

  return layout;
}