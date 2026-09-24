import { useCallback, useState } from "react";
import { StripeEmbeddedCheckout } from "@/components/StripeEmbeddedCheckout";

interface CheckoutOptions {
  priceId: string;
  userId?: string;
  returnUrl?: string;
}

const RETURN_PATH = "/checkout/return?session_id={CHECKOUT_SESSION_ID}";

/**
 * Opens the embedded checkout overlay. Returns the rendered element
 * directly (never a component factory, which would remount and lose the
 * client secret).
 */
export function useStripeCheckout() {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<CheckoutOptions | null>(null);

  const openCheckout = useCallback((opts: CheckoutOptions) => {
    setOptions({ ...opts, returnUrl: opts.returnUrl || `${window.location.origin}${RETURN_PATH}` });
    setIsOpen(true);
  }, []);

  const closeCheckout = useCallback(() => {
    setIsOpen(false);
    setOptions(null);
  }, []);

  const checkoutElement =
    isOpen && options ? <StripeEmbeddedCheckout {...options} /> : null;

  return { openCheckout, closeCheckout, isOpen, checkoutElement };
}
