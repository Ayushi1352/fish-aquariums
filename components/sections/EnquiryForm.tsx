"use client";

import { useEffect, useState } from "react";
import type { EnquiryFormData, FormField, ServiceItem, ShopItem } from "@/types/templates.types";
import { useDummySubmit } from "@/components/ui/useDummySubmit";
import { Icon } from "@/components/ui/Icon";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { PRODUCT_EVENT } from "@/components/ui/productEvents";

/**
 * Soft pearl fields with rounded corners, no visible border and a line icon on the left; on hover a light line shows, in
 * focus the field turns white with a deep aqua line and a soft aqua ring
 */
const base =
  "peer w-full appearance-none rounded-2xl border border-transparent bg-[var(--color-bg-main)] pl-11 pr-5 font-sans text-[0.95rem] font-medium text-[var(--color-ink)] outline-none transition-[background-color,border-color,box-shadow] placeholder:text-[var(--color-text-muted)] hover:border-[var(--color-border-strong)] focus:border-[var(--color-aqua-deep)] focus:bg-[var(--color-white)] focus:shadow-[0_0_0_4px_var(--color-ring)] lg:rounded-[1.2rem] lg:border-[0.0625rem] lg:pl-[4.4rem] lg:pr-[1.6rem] lg:text-[1.3rem] lg:focus:shadow-[0_0_0_0.3rem_var(--color-ring)]";
const field = `${base} h-[3.25rem] lg:h-[4.2rem]`;
const iconClass =
  "pointer-events-none absolute left-4 size-[1.1rem] text-[var(--color-text-muted)] transition-colors peer-focus:text-[var(--color-aqua-deep)] lg:left-[1.5rem] lg:size-[1.6rem]";
/** muted text in a list until a choice is made */
const selectClass = `${field} pr-10 has-[option[value='']:checked]:text-[var(--color-text-muted)] lg:pr-[4rem]`;
const arrowClass = "pointer-events-none absolute right-4 size-4 text-[var(--color-text-muted)] lg:right-[1.5rem] lg:size-[1.5rem]";

type FieldProps = {
  name: string;
  field: FormField;
  type?: string;
  autoComplete?: string;
};

const Field = ({ name, field: data, type = "text", autoComplete }: FieldProps) => (
  <label className="relative flex items-center">
    <span className="sr-only">{data.placeholder}</span>
    <input name={name} type={type} required placeholder={data.placeholder} autoComplete={autoComplete} className={field} />
    <Icon name={data.icon} className={iconClass} strokeWidth={1.7} />
  </label>
);

type ChoiceProps = {
  name: string;
  field: FormField;
  options: string[];
  required?: boolean;
};

/** A list with its icon on the left and an arrow on the right */
const Choice = ({ name, field: data, options, required = false }: ChoiceProps) => (
  <label className="relative flex items-center">
    <span className="sr-only">{data.placeholder}</span>
    <select name={name} required={required} defaultValue="" className={selectClass}>
      <option value="" disabled={required}>
        {data.placeholder}
      </option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <Icon name={data.icon} className={iconClass} strokeWidth={1.7} />
    <Icon name="TbChevronDown" className={arrowClass} strokeWidth={2} />
  </label>
);

/**
 * The "Fish or tank" list (everything in the shop). A shop card's "Enquire" button picks it here (one window event). It lives inside the
 * form, so it starts empty again when the form is cleared after a send.
 */
const ProductChoice = ({ field: data, products }: { field: FormField; products: ShopItem[] }) => {
  const [product, setProduct] = useState("");

  useEffect(() => {
    const onChoose = (event: Event) => setProduct((event as CustomEvent<string>).detail);
    window.addEventListener(PRODUCT_EVENT, onChoose);
    return () => window.removeEventListener(PRODUCT_EVENT, onChoose);
  }, []);

  return (
    <label className="relative flex items-center">
      <span className="sr-only">{data.placeholder}</span>
      <select name="product" value={product} onChange={(event) => setProduct(event.target.value)} className={selectClass}>
        <option value="">{data.placeholder}</option>
        {products.map((item) => (
          <option key={item.id} value={item.title}>
            {item.title}
          </option>
        ))}
      </select>
      <Icon name={data.icon} className={iconClass} strokeWidth={1.7} />
      <Icon name="TbChevronDown" className={arrowClass} strokeWidth={2} />
    </label>
  );
};

/** The consultation form (`services` fills the "Service" list, `products` the "Fish or tank" list); dummy submit with a thank-you message in place of the button */
export const EnquiryForm = ({ data, services, products }: { data: EnquiryFormData; services: ServiceItem[]; products: ShopItem[] }) => {
  const submit = useDummySubmit();
  const { fields } = data;

  // remounting the form (via key) after each send clears every field
  return (
    <form
      key={submit.round}
      onSubmit={submit.onSubmit}
      onInput={submit.onInput}
      aria-busy={submit.sending}
      className="mt-6 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:mt-[1.4rem] lg:flex-1 lg:grid-rows-[auto_auto_auto_1fr_auto] lg:gap-[0.9rem]"
    >
      <Field name="name" field={fields.name} autoComplete="name" />
      <Field name="phone" type="tel" field={fields.phone} autoComplete="tel" />
      <Field name="email" type="email" field={fields.email} autoComplete="email" />
      <Field name="city" field={fields.city} autoComplete="address-level2" />
      <Choice name="service" field={fields.service} options={services.map((service) => service.title)} required />
      <ProductChoice field={fields.product} products={products} />

      <label className="relative flex sm:col-span-2">
        <span className="sr-only">{fields.message.placeholder}</span>
        <textarea name="message" rows={4} placeholder={fields.message.placeholder} className={`${base} h-32 resize-y py-3.5 lg:h-full lg:min-h-[6rem] lg:resize-none lg:py-[1.1rem]`} />
        <Icon name={fields.message.icon} className={`${iconClass} top-4 lg:top-[1.3rem]`} strokeWidth={1.7} />
      </label>

      {submit.showMessage ? (
        <FormSuccess
          name={submit.name}
          title={data.successTitle}
          message={data.success}
          leaving={submit.status === "leaving"}
          visibleFor={submit.visibleFor}
          onClose={submit.dismiss}
          closeLabel={data.closeLabel}
          className="sm:col-span-2 lg:mt-[0.6rem]"
        />
      ) : (
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:mt-[0.6rem] lg:gap-[2rem]">
          <button type="submit" disabled={submit.sending} className={`${buttonClass} ${buttonSize} w-full sm:w-auto`}>
            {submit.sending ? (
              <>
                <Spinner className="size-5 lg:size-[1.6rem]" />
                {data.sending}
              </>
            ) : (
              <>
                {data.button}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.6rem]`} strokeWidth={2.2} />
              </>
            )}
          </button>
          <p className="text-center font-sans text-[0.82rem] text-[var(--color-text-muted)] sm:text-left lg:text-[1.2rem]">{data.note}</p>
        </div>
      )}
    </form>
  );
};
