import { RefObject, useEffect } from "react";

type Params = {
  ref: RefObject<HTMLElement | null>;
  onLoadMore: () => void;
  disabled?: boolean;
  rootMargin?: string;
};

export const useInfiniteScroll = ({
  ref,
  onLoadMore,
  disabled = false,
  rootMargin = "200px",
}: Params) => {
  useEffect(() => {
    if (disabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];

        if (target.isIntersecting) {
          onLoadMore();
        }
      },
      {
        root: null,
        rootMargin,
        threshold: 0,
      },
    );

    const el = ref.current;

    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [ref, onLoadMore, disabled, rootMargin]);
};
