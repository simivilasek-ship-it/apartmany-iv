"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  apartmentsMeta,
  czk,
  ratesFor,
  EMAIL,
  EMAIL_HREF,
  getDict,
  HAS_EMAIL,
  HAS_PHONE,
  MAX_GUESTS,
  PHONE_HREF,
  PHONE_LABEL,
} from "@/lib/content";
import { routes, type Locale } from "@/lib/site";

const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();
const emailOnly = !web3Key && !formEndpoint;
const dayMs = 86_400_000;

function nextDay(iso: string) {
  if (!iso) return undefined;
  return new Date(Date.parse(iso) + dayMs).toISOString().slice(0, 10);
}

const field =
  "min-h-12 min-w-0 w-full rounded-lg border border-line bg-bg px-4 py-[13px] font-sans text-base text-ink outline-none transition-[border-color,background-color] duration-200 placeholder:text-mid focus:border-accent focus:bg-white focus-visible:ring-2 focus-visible:ring-accent/30 aria-[invalid=true]:border-red-600 lg:text-[15px]";
const labelClass = "text-[13px] font-semibold tracking-[0.3px] text-dark";

type FieldErrors = Partial<Record<"arrival" | "departure" | "name" | "contact" | "gdpr", string>>;

type ErrorKind = "none" | "validation" | "tooFast" | "sendError";

function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;
  const digits = trimmed.replace(/[\s()\-+]/g, "");
  return /^\d{9,15}$/.test(digits);
}

export function ContactForm({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const formId = useId();
  const mountedAt = useRef(0);
  const [minDate, setMinDate] = useState("");
  const [arrivalValue, setArrivalValue] = useState("");
  const [departureValue, setDepartureValue] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const [apartmentId, setApartmentId] = useState("");
  const options = apartmentsMeta.filter((apt) => guestCount <= apt.capacity);
  const selected = options.find((apt) => String(apt.id) === apartmentId);
  const nights = (Date.parse(departureValue) - Date.parse(arrivalValue)) / dayMs;
  const rates = selected && ratesFor(selected.id);

  function resetStay() {
    setArrivalValue("");
    setDepartureValue("");
    setGuestCount(2);
    setApartmentId("");
  }

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [errorKind, setErrorKind] = useState<ErrorKind>("none");

  useEffect(() => {
    mountedAt.current = Date.now();
    setMinDate(todayISO());
    const id = new URLSearchParams(window.location.search).get("apartman");
    if (id && apartmentsMeta.some((apt) => String(apt.id) === id)) setApartmentId(id);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("website") ?? "").trim()) {
      setStatus("success");
      form.reset();
      resetStay();
      setErrors({});
      setErrorKind("none");
      return;
    }

    if (Date.now() - mountedAt.current < 800) {
      setStatus("error");
      setErrorKind("tooFast");
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const arrival = String(data.get("arrival") ?? "").trim();
    const departure = String(data.get("departure") ?? "").trim();
    const guests = String(data.get("guests") ?? "2").trim();
    const apartment = String(data.get("apartment") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const gdpr = data.get("gdpr") === "on" || data.get("gdpr") === "true";

    const today = todayISO();
    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = t.contact.errors.name;
    if (!contact || !isValidContact(contact)) nextErrors.contact = t.contact.errors.contact;
    if (!arrival || arrival < today) nextErrors.arrival = t.contact.errors.arrival;
    if (!departure || (arrival && departure <= arrival)) {
      nextErrors.departure = t.contact.errors.departure;
    }
    if (!gdpr) nextErrors.gdpr = t.contact.errors.gdpr;

    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      setStatus("idle");
      setErrorKind("validation");
      return;
    }

    if (emailOnly) {
      const body = [
        "Dobrý den, máte prosím volný termín?",
        `Příjezd: ${arrival}`,
        `Odjezd: ${departure}`,
        `Počet osob: ${guests}`,
        `Apartmán: ${apartment || "bez preference"}`,
        message,
        name,
        contact,
      ].join("\n");
      setStatus("idle");
      setErrorKind("none");
      window.location.href = `${EMAIL_HREF}?subject=${encodeURIComponent("Poptávka ubytování")}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    setErrorKind("none");

    try {
      if (web3Key) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `Poptávka Apartmány I&V: ${arrival} až ${departure} (${guests} os.)`,
            from_name: name,
            name,
            contact,
            arrival,
            departure,
            guests,
            apartment,
            message,
            locale,
            botcheck: "",
          }),
        });
        const json = (await res.json()) as { success?: boolean };
        if (!res.ok || !json.success) throw new Error("Web3Forms error");
      } else if (formEndpoint) {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: `Poptávka Apartmány I&V: ${arrival} až ${departure} (${guests} os.)`,
            name,
            contact,
            arrival,
            departure,
            guests,
            apartment,
            message,
            locale,
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      }

      setStatus("success");
      form.reset();
      resetStay();
      setErrors({});
      setErrorKind("none");
    } catch {
      setStatus("error");
      setErrorKind("sendError");
    }
  }

  const fallbackContact = HAS_PHONE ? (
    <a href={PHONE_HREF} className="font-semibold underline">
      {PHONE_LABEL}
    </a>
  ) : HAS_EMAIL ? (
    <a href={EMAIL_HREF} className="font-semibold underline">
      {EMAIL}
    </a>
  ) : (
    <span className="font-semibold">{EMAIL}</span>
  );

  return (
    <form
      noValidate
      method="post"
      onChange={(event) => {
        if (status === "success") setStatus("idle");
        const fieldName = event.target.getAttribute("name") as keyof FieldErrors;
        if (errors[fieldName]) {
          const updated = { ...errors };
          delete updated[fieldName];
          setErrors(updated);
          if (!Object.keys(updated).length) setErrorKind("none");
        }
      }}
      onSubmit={onSubmit}
      className="relative flex flex-col gap-4 rounded-xl border border-line bg-card p-4 sm:gap-5 sm:p-8"
    >
      <div>
        <h3 className="mb-1 text-2xl font-semibold tracking-tight text-dark">{t.contact.formTitle}</h3>
        <p className="text-[13px] text-mid">{t.contact.formRequiredHint}</p>
      </div>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Web</label>
        <input id={`${formId}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${formId}-name`} className={labelClass}>
            {t.contact.name}
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t.contact.namePlaceholder}
            className={field}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${formId}-name-err` : undefined}
          />
          {errors.name ? (
            <p id={`${formId}-name-err`} className="text-[13px] text-red-700" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${formId}-contact`} className={labelClass}>
            {t.contact.contactField}
          </label>
          <input
            id={`${formId}-contact`}
            name="contact"
            type="text"
            placeholder={t.contact.contactPlaceholder}
            className={field}
            aria-invalid={errors.contact ? true : undefined}
            aria-describedby={errors.contact ? `${formId}-contact-err` : undefined}
          />
          {errors.contact ? (
            <p id={`${formId}-contact-err`} className="text-[13px] text-red-700" role="alert">
              {errors.contact}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${formId}-arrival`} className={labelClass}>
            {t.contact.arrival}
          </label>
          <input
            id={`${formId}-arrival`}
            name="arrival"
            type="date"
            min={minDate || undefined}
            value={arrivalValue}
            onChange={(e) => {
              setArrivalValue(e.target.value);
              if (departureValue <= e.target.value) setDepartureValue("");
            }}
            className={field}
            aria-invalid={errors.arrival ? true : undefined}
            aria-describedby={errors.arrival ? `${formId}-arrival-err` : undefined}
          />
          {errors.arrival ? (
            <p id={`${formId}-arrival-err`} className="text-[13px] text-red-700" role="alert">
              {errors.arrival}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${formId}-departure`} className={labelClass}>
            {t.contact.departure}
          </label>
          <input
            id={`${formId}-departure`}
            name="departure"
            type="date"
            min={nextDay(arrivalValue || minDate)}
            value={departureValue}
            onChange={(e) => setDepartureValue(e.target.value)}
            className={field}
            aria-invalid={errors.departure ? true : undefined}
            aria-describedby={errors.departure ? `${formId}-departure-err` : undefined}
          />
          {errors.departure ? (
            <p id={`${formId}-departure-err`} className="text-[13px] text-red-700" role="alert">
              {errors.departure}
            </p>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <label htmlFor={`${formId}-guests`} className={labelClass}>
            {t.contact.guests}
          </label>
          <select
            id={`${formId}-guests`}
            name="guests"
            value={guestCount}
            className={field}
            onChange={(e) => {
              const count = Number(e.target.value);
              setGuestCount(count);
              if (selected && count > selected.capacity) setApartmentId("");
            }}
          >
            {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {t.contact.guestsUnit(n)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <label htmlFor={`${formId}-apartment`} className={labelClass}>
            {t.contact.apartment}
          </label>
          <select
            id={`${formId}-apartment`}
            name="apartment"
            value={apartmentId}
            onChange={(e) => setApartmentId(e.target.value)}
            className={field}
          >
            <option value="">{t.contact.apartmentAny}</option>
            {options.map(({ id: n }) => (
              <option key={n} value={String(n)}>
                {t.apartments.items[n - 1].name}
              </option>
            ))}
          </select>
        </div>
        <div className="empty:hidden sm:col-span-2">
          {options.length < apartmentsMeta.length && <p className="text-sm text-mid">{t.contact.capacityHint}</p>}
          {nights > 0 && (
            <div aria-live="polite" className="text-sm text-mid">
              {arrivalValue >= minDate &&
                (rates ? (
                  <div className="mt-2 rounded-lg bg-bg p-4">
                    <p className="font-semibold text-dark">
                      Cena za pobyt ({nights} × {czk(rates.price)})
                    </p>
                    <p>
                      Standardní cena <strong>{czk(nights * rates.price)}</strong>
                    </p>
                    <p>
                      Nevratná rezervace <strong>{czk(nights * rates.nonRefundable)}</strong>
                    </p>
                    <p className="mt-2">Cena zahrnuje poplatek z pobytu. Volný termín vám potvrdíme.</p>
                  </div>
                ) : (
                  "Pro výpočet ceny vyberte konkrétní apartmán."
                ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${formId}-message`} className={labelClass}>
          {t.contact.message} <span className="font-normal text-mid">{t.contact.messageOptional}</span>
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          maxLength={1000}
          rows={3}
          placeholder={t.contact.messagePlaceholder}
          className={`${field} min-h-[96px] resize-y`}
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id={`${formId}-gdpr`}
          name="gdpr"
          type="checkbox"
          className="mt-1 size-[18px] shrink-0 cursor-pointer accent-accent"
          aria-invalid={errors.gdpr ? true : undefined}
          aria-describedby={errors.gdpr ? `${formId}-gdpr-err` : undefined}
        />
        <label htmlFor={`${formId}-gdpr`} className="text-[13px] leading-[1.6] text-mid">
          {t.contact.gdprPrefix}{" "}
          <Link
            href={routes.privacy}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline underline-offset-2 hover:text-accent-lt"
          >
            {t.contact.gdprLink}
          </Link>
          . *
        </label>
      </div>
      {errors.gdpr ? (
        <p id={`${formId}-gdpr-err`} className="-mt-3 text-[13px] text-red-700" role="alert">
          {errors.gdpr}
        </p>
      ) : null}

      <div aria-live="polite" className="empty:hidden">
        {status === "success" ? (
          <p className="text-sm font-medium text-accent">{t.contact.success}</p>
        ) : null}
        {errorKind === "validation" ? (
          <p className="text-sm text-red-700">{t.contact.fixErrors}</p>
        ) : null}
        {errorKind === "tooFast" ? <p className="text-sm text-red-700">{t.contact.tooFast}</p> : null}
        {errorKind === "sendError" ? (
          <p className="text-sm text-red-700">
            {t.contact.sendErrorPrefix} {fallbackContact}.
          </p>
        ) : null}
      </div>

      {emailOnly && (
        <p className="text-sm text-mid">
          Otevře se vaše poštovní aplikace. Zprávu v ní ještě odešlete. Pokud se neotevře, napište nám na{" "}
          <a href={EMAIL_HREF} className="underline">
            {EMAIL}
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="cursor-pointer self-start rounded-lg border-0 bg-accent px-8 py-3.5 font-sans text-sm font-semibold text-white transition duration-200 hover:bg-accent-lt disabled:cursor-wait disabled:opacity-70 max-sm:w-full"
      >
        {status === "sending" ? t.contact.sending : emailOnly ? "Připravit e-mail" : t.contact.submit}
      </button>
      <p className="-mt-1 text-xs leading-normal text-mid">{t.contact.underButton}</p>
    </form>
  );
}
