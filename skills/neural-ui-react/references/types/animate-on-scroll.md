# @neural-ui/react/animate-on-scroll

Published declarations from `dist/animate-on-scroll.d.ts`. Import via the public package path.

```ts
export interface ScrollAnimationOptions {
    enterClass?: string;
    leaveClass?: string;
    once?: boolean;
    disabled?: boolean;
    root?: Element | null;
    rootMargin?: string;
    threshold?: number;
}
/** Attach this callback ref to the element whose visibility controls the animation. */
export declare function useAnimateOnScroll({ enterClass, leaveClass, once, disabled, root, rootMargin, threshold, }?: ScrollAnimationOptions): (element: HTMLElement | null) => (() => void) | undefined;
```
