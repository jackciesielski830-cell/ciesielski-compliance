"use client";

import { useEffect, useRef, useState } from "react";

const PAYPAL_SDK_SRC =
  "https://www.paypal.com/sdk/js?client-id=BAA_56RO2q8dUqXHWZgM9-mWrST540O0yGbJbBcVE8JgpRlDUifIgWU4lZebpTimNeWFnub7tCSEW6amHs&components=hosted-buttons&enable-funding=venmo&currency=USD";

const HOSTED_BUTTON_ID = "LKZV5TNRF899N";
const CONTAINER_ID = "paypal-container-LKZV5TNRF899N";

type PayPalHostedButtons = {
  HostedButtons: (options: { hostedButtonId: string }) => {
    render: (selector: string) => Promise<void> | void;
  };
};

declare global {
  interface Window {
    paypal?: PayPalHostedButtons;
  }
}

let paypalSdkPromise: Promise<void> | null = null;
let paypalRenderQueue: Promise<void> = Promise.resolve();

function loadPayPalSdk(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("PayPal SDK can only load in the browser."));
  }

  if (window.paypal?.HostedButtons) {
    return Promise.resolve();
  }

  if (paypalSdkPromise) {
    return paypalSdkPromise;
  }

  paypalSdkPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-paypal-hosted-buttons="true"]',
    );

    const settle = () => {
      if (window.paypal?.HostedButtons) {
        resolve();
        return;
      }
      paypalSdkPromise = null;
      reject(new Error("PayPal SDK loaded without HostedButtons."));
    };

    if (existing) {
      if (window.paypal?.HostedButtons) {
        resolve();
        return;
      }
      existing.addEventListener("load", settle, { once: true });
      existing.addEventListener(
        "error",
        () => {
          paypalSdkPromise = null;
          reject(new Error("PayPal SDK failed to load."));
        },
        { once: true },
      );
      return;
    }

    const script = document.createElement("script");
    script.src = PAYPAL_SDK_SRC;
    script.async = true;
    script.dataset.paypalHostedButtons = "true";
    script.onload = settle;
    script.onerror = () => {
      paypalSdkPromise = null;
      script.remove();
      reject(new Error("PayPal SDK failed to load."));
    };
    document.body.appendChild(script);
  });

  return paypalSdkPromise;
}

export function PayPalPlaybookButton() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;

    async function renderHostedButton() {
      try {
        await loadPayPalSdk();
        if (cancelled || !container || !window.paypal?.HostedButtons) {
          return;
        }

        const previous = paypalRenderQueue;
        let releaseQueue: () => void = () => {};
        paypalRenderQueue = new Promise<void>((resolve) => {
          releaseQueue = resolve;
        });

        await previous;

        try {
          if (cancelled || !window.paypal?.HostedButtons) {
            return;
          }

          container.replaceChildren();
          await window.paypal
            .HostedButtons({ hostedButtonId: HOSTED_BUTTON_ID })
            .render(`#${CONTAINER_ID}`);

          if (cancelled) {
            container.replaceChildren();
            return;
          }

          setStatus("ready");
        } finally {
          releaseQueue();
        }
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      }
    }

    void renderHostedButton();

    return () => {
      cancelled = true;
      container?.replaceChildren();
    };
  }, []);

  return (
    <div className="mt-5">
      {status === "loading" ? (
        <p className="mb-3 text-sm text-slate">Loading secure PayPal checkout…</p>
      ) : null}
      {status === "error" ? (
        <p className="mb-3 text-sm leading-6 text-slate">
          PayPal checkout could not be loaded. Refresh the page to try again.
        </p>
      ) : null}
      <div id={CONTAINER_ID} ref={containerRef} />
    </div>
  );
}
