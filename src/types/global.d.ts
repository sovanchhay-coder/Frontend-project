/**
 * Global ambient declarations.
 */

declare global {
  interface Window {
    /** Injected build-time flag toggling mock vs. real backend. */
    __SVC_USE_MOCK__?: boolean;
  }
}

export {};
