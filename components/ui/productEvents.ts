/** A shop card's "Enquire" button sends the fish or tank to the enquiry form (one window event), which picks it in its list */
export const PRODUCT_EVENT = "finvora:product";

/** Picks the fish or tank in the enquiry form (the link itself scrolls down to the form) */
export const chooseProduct = (product: string) => {
  window.dispatchEvent(new CustomEvent<string>(PRODUCT_EVENT, { detail: product }));
};
