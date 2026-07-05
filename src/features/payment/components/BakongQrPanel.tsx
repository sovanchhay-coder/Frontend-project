"use client";

import type { BakongQrPayload } from "../types";

export interface BakongQrPanelProps {
  payload: BakongQrPayload;
  onExpired?: () => void;
}

/**
 * Placeholder — mock Bakong KHQR panel (QR image, countdown, status) built in
 * the payment milestone. Not connected to any real payment processor.
 */
export function BakongQrPanel(_props: BakongQrPanelProps) {
  return <div data-component="BakongQrPanel" />;
}
