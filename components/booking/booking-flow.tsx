"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Check } from "@/components/icons";
import { BookingSummary } from "@/components/booking/booking-summary";
import {
  ARRIVAL_TIMES,
  ROOMS,
  addDays,
  formatLKR,
  formatStayDate,
  getRoom,
  nightsBetween,
  stayTotals,
} from "@/lib/booking";

type Step = 1 | 2 | 3 | 4;

const STEPS: { id: Step; label: string }[] = [
  { id: 1, label: "Your stay" },
  { id: 2, label: "Your room" },
  { id: 3, label: "Guest details" },
  { id: 4, label: "Payment" },
];

const ADULT_OPTIONS = [1, 2, 3];
const CHILD_OPTIONS = [0, 1, 2];

type Details = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  arrivalTime: string;
  requests: string;
};

export function BookingFlow({
  defaultCheckIn,
  defaultCheckOut,
  defaultRoomId,
  today,
}: {
  defaultCheckIn: string;
  defaultCheckOut: string;
  defaultRoomId: string;
  today: string;
}) {
  const [step, setStep] = useState<Step>(1);
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomId, setRoomId] = useState(defaultRoomId);
  const [details, setDetails] = useState<Details>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    arrivalTime: ARRIVAL_TIMES[1],
    requests: "",
  });
  const [payment, setPayment] = useState({
    name: "",
    number: "",
    expiry: "",
    cvc: "",
  });
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [processing, setProcessing] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const nights = nightsBetween(checkIn, checkOut);
  const room = getRoom(roomId);
  const guestCount = adults + children;
  const totals = stayTotals(room, nights);
  const availableRooms = ROOMS.filter((item) => item.sleeps >= guestCount);

  function goTo(next: Step) {
    setErrors({});
    setStep(next);
    window.setTimeout(() => {
      document
        .getElementById("booking-flow")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  }

  function updateDetail<K extends keyof Details>(key: K, value: Details[K]) {
    setDetails((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
  }

  function clearError(key: string) {
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function handleCheckIn(value: string) {
    setCheckIn(value);
    clearError("checkIn");
    clearError("checkOut");
    if (value && (checkOut <= value || nightsBetween(value, checkOut) < 1)) {
      setCheckOut(addDays(value, 1));
    }
  }

  function continueStay(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!checkIn) next.checkIn = "Please choose an arrival date.";
    if (!checkOut) next.checkOut = "Please choose a departure date.";
    else if (nights < 1) next.checkOut = "Departure must be after arrival.";
    if (guestCount > 3) {
      next.guests = "Each room welcomes up to three guests. For larger parties, please call us.";
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    if (!availableRooms.some((item) => item.id === roomId)) {
      setRoomId(availableRooms[0]?.id ?? "deluxe");
    }
    setErrors({});
    goTo(2);
  }

  function continueRoom() {
    if (!roomId) {
      setErrors({ room: "Please choose a room to continue." });
      return;
    }
    goTo(3);
  }

  function continueDetails(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!details.firstName.trim()) next.firstName = "Please add a first name.";
    if (!details.lastName.trim()) next.lastName = "Please add a last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (details.phone.replace(/\D/g, "").length < 7) {
      next.phone = "Please enter a telephone number we can reach you on.";
    }
    if (!details.country.trim()) next.country = "Please add your country.";
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setErrors({});
    goTo(4);
  }

  function submitPayment(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!payment.name.trim()) next.cardName = "Please add the name on the card.";
    if (payment.number.replace(/\D/g, "").length < 15) {
      next.cardNumber = "Please enter a valid card number.";
    }
    const expiryMatch = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(payment.expiry);
    if (!expiryMatch) {
      next.expiry = "Use the format MM / YY.";
    }
    if (!/^\d{3,4}$/.test(payment.cvc)) {
      next.cvc = "CVC must be 3 or 4 digits.";
    }
    if (!terms) next.terms = "Please accept the booking conditions.";
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setProcessing(true);
    window.setTimeout(() => {
      setReference(
        `KJ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      );
      setProcessing(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1400);
  }

  async function copyReference() {
    if (!reference) return;
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (reference) {
    return (
      <section className="container-x py-14 md:py-24">
        <div className="mx-auto max-w-3xl border border-ink/15 bg-[#fbf8f0] p-7 text-center sm:p-10 md:p-14">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-pink text-pink">
            <Check className="h-7 w-7" />
          </div>
          <p className="eyebrow mt-8 text-pink">Reservation confirmed</p>
          <h1 className="display mt-4 text-[clamp(2.6rem,6vw,4.6rem)]">
            See you by the sea.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            Thank you, {details.firstName}. Your room is held and a confirmation
            is on its way to {details.email}.
          </p>

          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 border border-ink/15 px-5 py-3">
            <span className="text-[9px] uppercase tracking-[0.22em] text-muted">
              Reference
            </span>
            <span className="font-display text-lg tracking-wide">{reference}</span>
            <button
              type="button"
              onClick={copyReference}
              className="text-[10px] uppercase tracking-[0.16em] text-pink underline underline-offset-4 hover:text-pink-deep"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <dl className="mt-10 grid gap-x-8 gap-y-6 border-y border-ink/10 py-8 text-left sm:grid-cols-2">
            <div>
              <dt className="text-[9px] uppercase tracking-[0.22em] text-muted">
                Arrival
              </dt>
              <dd className="mt-1.5 font-display text-xl">{formatStayDate(checkIn)}</dd>
              <dd className="mt-1 text-[12px] text-muted">From 2:00 pm</dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.22em] text-muted">
                Departure
              </dt>
              <dd className="mt-1.5 font-display text-xl">{formatStayDate(checkOut)}</dd>
              <dd className="mt-1 text-[12px] text-muted">By 11:00 am</dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.22em] text-muted">
                Room
              </dt>
              <dd className="mt-1.5 font-display text-xl">{room.name}</dd>
              <dd className="mt-1 text-[12px] text-muted">
                {nights} {nights === 1 ? "night" : "nights"} · {guestCount}{" "}
                {guestCount === 1 ? "guest" : "guests"}
              </dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.22em] text-muted">
                Total
              </dt>
              <dd className="mt-1.5 font-display text-xl">{formatLKR(totals.total)}</dd>
              <dd className="mt-1 text-[12px] text-muted">Including service charge</dd>
            </div>
          </dl>

          <p className="mt-7 text-[12px] leading-relaxed text-muted">
            Questions before you arrive? Call{" "}
            <a href="tel:+94742021777" className="text-ink underline underline-offset-4">
              +94 74 202 1777
            </a>{" "}
            or email{" "}
            <a
              href="mailto:info@kayjayhotels.com"
              className="text-ink underline underline-offset-4"
            >
              info@kayjayhotels.com
            </a>
            .
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={() => window.print()} className="btn-pink">
              Print details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 border border-ink/25 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink/60"
            >
              Back to home
            </Link>
          </div>

          <p className="mt-7 text-[10px] uppercase tracking-[0.18em] text-muted">
            Demonstration booking — no payment has been processed.
          </p>
        </div>
      </section>
    );
  }

  return (
    <div id="booking-flow" className="scroll-mt-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12 xl:gap-20">
          <div>
            <Stepper
              step={step}
              onStepClick={(next) => {
                if (next < step) goTo(next);
              }}
            />

            <div className="mt-8 md:mt-10">
              {step === 1 ? (
                <form onSubmit={continueStay} noValidate>
                  <StepHeading
                    eyebrow="Step one"
                    title="When shall we expect you?"
                    note="Minimum one night"
                  />

                  <div className="mt-8 grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="checkIn" className="field-label">
                        Arrival
                      </label>
                      <input
                        id="checkIn"
                        type="date"
                        min={today}
                        value={checkIn}
                        onChange={(event) => handleCheckIn(event.target.value)}
                        aria-invalid={Boolean(errors.checkIn)}
                        className="field"
                      />
                      {errors.checkIn ? (
                        <span className="field-error">{errors.checkIn}</span>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="checkOut" className="field-label">
                        Departure
                      </label>
                      <input
                        id="checkOut"
                        type="date"
                        min={checkIn ? addDays(checkIn, 1) : today}
                        value={checkOut}
                        onChange={(event) => {
                          setCheckOut(event.target.value);
                          clearError("checkOut");
                        }}
                        aria-invalid={Boolean(errors.checkOut)}
                        className="field"
                      />
                      {errors.checkOut ? (
                        <span className="field-error">{errors.checkOut}</span>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-8 grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="adults" className="field-label">
                        Adults
                      </label>
                      <select
                        id="adults"
                        value={adults}
                        onChange={(event) => {
                          setAdults(Number(event.target.value));
                          clearError("guests");
                        }}
                        className="field-select"
                      >
                        {ADULT_OPTIONS.map((value) => (
                          <option key={value} value={value}>
                            {value} {value === 1 ? "adult" : "adults"}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="children" className="field-label">
                        Children
                      </label>
                      <select
                        id="children"
                        value={children}
                        onChange={(event) => {
                          setChildren(Number(event.target.value));
                          clearError("guests");
                        }}
                        className="field-select"
                      >
                        {CHILD_OPTIONS.map((value) => (
                          <option key={value} value={value}>
                            {value === 0
                              ? "No children"
                              : `${value} ${value === 1 ? "child" : "children"}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {errors.guests ? (
                    <p className="field-error mt-4">{errors.guests}</p>
                  ) : null}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5">
                    <p className="text-[12px] text-muted">
                      {nights > 0
                        ? `${nights} ${nights === 1 ? "night" : "nights"} · Rates are per room, per night`
                        : "Select your dates to see availability."}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-pink">
                      Best rate, direct
                    </p>
                  </div>

                  <div className="mt-8">
                    <button type="submit" className="btn-pink min-w-[240px]">
                      Check availability
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              ) : null}

              {step === 2 ? (
                <div>
                  <StepHeading
                    eyebrow="Step two"
                    title="Choose your room."
                    note={`${formatStayDate(checkIn)} — ${formatStayDate(checkOut)} · ${nights} ${nights === 1 ? "night" : "nights"}`}
                  />

                  <div className="mt-8 space-y-4">
                    {ROOMS.map((option) => {
                      const isAvailable = option.sleeps >= guestCount;
                      const selected = option.id === roomId && isAvailable;
                      return (
                        <label
                          key={option.id}
                          className={`group flex gap-4 border p-3 transition-colors duration-300 sm:gap-5 sm:p-4 ${
                            selected
                              ? "border-pink bg-[#fbf1f6]"
                              : "border-ink/15 bg-[#fbf8f0] hover:border-ink/40"
                          } ${isAvailable ? "cursor-pointer" : "cursor-not-allowed opacity-45"}`}
                        >
                          <input
                            type="radio"
                            name="room"
                            value={option.id}
                            checked={selected}
                            disabled={!isAvailable}
                            onChange={() => {
                              setRoomId(option.id);
                              clearError("room");
                            }}
                            className="sr-only"
                          />
                          <span className="relative h-28 w-24 shrink-0 overflow-hidden sm:h-36 sm:w-40">
                            <Image
                              src={option.image}
                              alt={option.name}
                              fill
                              sizes="(max-width: 640px) 96px, 160px"
                              className={`object-cover saturate-[0.8] ${option.imagePosition ?? ""}`}
                            />
                          </span>
                          <span className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                            <span>
                              <span className="flex items-start justify-between gap-3">
                                <span className="font-display text-[22px] leading-tight sm:text-2xl">
                                  {option.name}
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block font-display text-[19px] leading-none">
                                    {formatLKR(option.price)}
                                  </span>
                                  <span className="mt-1 block text-[9px] uppercase tracking-[0.14em] text-muted">
                                    per night
                                  </span>
                                </span>
                              </span>
                              <span className="mt-1.5 block text-[11px] uppercase tracking-[0.12em] text-muted">
                                {option.size} · {option.bed} · Sleeps {option.sleeps}
                              </span>
                              <span className="mt-2 hidden text-[12px] leading-relaxed text-muted sm:block">
                                {option.description}
                              </span>
                            </span>
                            <span className="mt-3 flex items-end justify-between gap-3">
                              <span className="hidden gap-3 text-[10px] uppercase tracking-[0.1em] text-muted md:flex">
                                {option.features.map((feature) => (
                                  <span key={feature}>{feature}</span>
                                ))}
                              </span>
                              <span className="ml-auto font-display text-[17px] leading-none">
                                {formatLKR(option.price * nights)}{" "}
                                <span className="font-sans text-[9px] uppercase tracking-[0.14em] text-muted">
                                  total
                                </span>
                              </span>
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {!availableRooms.length ? (
                    <p className="field-error mt-4">
                      No room fits this party size. Please call +94 74 202 1777
                      and we will arrange something.
                    </p>
                  ) : null}
                  {errors.room ? (
                    <p className="field-error mt-4">{errors.room}</p>
                  ) : null}

                  <StepNav
                    onBack={() => goTo(1)}
                    onNext={continueRoom}
                    nextLabel="Continue to details"
                    disabled={!availableRooms.length}
                  />
                </div>
              ) : null}

              {step === 3 ? (
                <form onSubmit={continueDetails} noValidate>
                  <StepHeading
                    eyebrow="Step three"
                    title="Who is joining us?"
                    note="A few details for your arrival"
                  />

                  <div className="mt-8 grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="firstName" className="field-label">
                        First name
                      </label>
                      <input
                        id="firstName"
                        autoComplete="given-name"
                        value={details.firstName}
                        onChange={(event) =>
                          updateDetail("firstName", event.target.value)
                        }
                        className="field"
                      />
                      {errors.firstName ? (
                        <span className="field-error">{errors.firstName}</span>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="lastName" className="field-label">
                        Last name
                      </label>
                      <input
                        id="lastName"
                        autoComplete="family-name"
                        value={details.lastName}
                        onChange={(event) =>
                          updateDetail("lastName", event.target.value)
                        }
                        className="field"
                      />
                      {errors.lastName ? (
                        <span className="field-error">{errors.lastName}</span>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="email" className="field-label">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={details.email}
                        onChange={(event) =>
                          updateDetail("email", event.target.value)
                        }
                        className="field"
                      />
                      {errors.email ? (
                        <span className="field-error">{errors.email}</span>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="phone" className="field-label">
                        Telephone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+94"
                        value={details.phone}
                        onChange={(event) =>
                          updateDetail("phone", event.target.value)
                        }
                        className="field"
                      />
                      {errors.phone ? (
                        <span className="field-error">{errors.phone}</span>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="country" className="field-label">
                        Country
                      </label>
                      <input
                        id="country"
                        autoComplete="country-name"
                        value={details.country}
                        onChange={(event) =>
                          updateDetail("country", event.target.value)
                        }
                        className="field"
                      />
                      {errors.country ? (
                        <span className="field-error">{errors.country}</span>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="arrivalTime" className="field-label">
                        Estimated arrival
                      </label>
                      <select
                        id="arrivalTime"
                        value={details.arrivalTime}
                        onChange={(event) =>
                          updateDetail("arrivalTime", event.target.value)
                        }
                        className="field-select"
                      >
                        {ARRIVAL_TIMES.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="requests" className="field-label">
                        Anything we should know?{" "}
                        <span className="normal-case tracking-normal text-muted/70">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        id="requests"
                        rows={3}
                        value={details.requests}
                        onChange={(event) =>
                          updateDetail("requests", event.target.value)
                        }
                        placeholder="Dietary needs, a special occasion, an early check-in…"
                        className="field"
                      />
                    </div>
                  </div>

                  <StepNav
                    onBack={() => goTo(2)}
                    nextLabel="Continue to payment"
                    submit
                  />
                </form>
              ) : null}

              {step === 4 ? (
                <form onSubmit={submitPayment} noValidate>
                  <StepHeading
                    eyebrow="Step four"
                    title="Complete your booking."
                    note="Secure, encrypted checkout"
                  />

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-ink/10 py-4 text-[12px] text-muted">
                    <span className="font-display text-[17px] text-ink">
                      {room.name}
                    </span>
                    <span>
                      {nights} {nights === 1 ? "night" : "nights"} · {guestCount}{" "}
                      {guestCount === 1 ? "guest" : "guests"}
                    </span>
                    <span className="ml-auto font-display text-[19px] text-ink">
                      {formatLKR(totals.total)}
                    </span>
                  </div>

                  <div className="mt-8 grid gap-7 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="cardName" className="field-label">
                        Name on card
                      </label>
                      <input
                        id="cardName"
                        autoComplete="cc-name"
                        value={payment.name}
                        onChange={(event) => {
                          setPayment({ ...payment, name: event.target.value });
                          clearError("cardName");
                        }}
                        className="field"
                      />
                      {errors.cardName ? (
                        <span className="field-error">{errors.cardName}</span>
                      ) : null}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="cardNumber" className="field-label">
                        Card number
                      </label>
                      <input
                        id="cardNumber"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        placeholder="0000 0000 0000 0000"
                        value={payment.number}
                        onChange={(event) => {
                          const digits = event.target.value
                            .replace(/\D/g, "")
                            .slice(0, 16);
                          setPayment({
                            ...payment,
                            number: digits.replace(/(.{4})/g, "$1 ").trim(),
                          });
                          clearError("cardNumber");
                        }}
                        className="field"
                      />
                      {errors.cardNumber ? (
                        <span className="field-error">{errors.cardNumber}</span>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="expiry" className="field-label">
                        Expiry
                      </label>
                      <input
                        id="expiry"
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        placeholder="MM / YY"
                        value={payment.expiry}
                        onChange={(event) => {
                          const digits = event.target.value
                            .replace(/\D/g, "")
                            .slice(0, 4);
                          setPayment({
                            ...payment,
                            expiry:
                              digits.length > 2
                                ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                                : digits,
                          });
                          clearError("expiry");
                        }}
                        className="field"
                      />
                      {errors.expiry ? (
                        <span className="field-error">{errors.expiry}</span>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="cvc" className="field-label">
                        CVC
                      </label>
                      <input
                        id="cvc"
                        inputMode="numeric"
                        autoComplete="cc-csc"
                        placeholder="123"
                        value={payment.cvc}
                        onChange={(event) => {
                          setPayment({
                            ...payment,
                            cvc: event.target.value.replace(/\D/g, "").slice(0, 4),
                          });
                          clearError("cvc");
                        }}
                        className="field"
                      />
                      {errors.cvc ? (
                        <span className="field-error">{errors.cvc}</span>
                      ) : null}
                    </div>
                  </div>

                  <label className="mt-8 flex cursor-pointer items-start gap-3 text-[12px] leading-relaxed text-muted">
                    <input
                      type="checkbox"
                      checked={terms}
                      onChange={(event) => {
                        setTerms(event.target.checked);
                        clearError("terms");
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-pink"
                    />
                    <span>
                      I accept the booking conditions and cancellation policy,
                      and understand this is a demonstration checkout.
                    </span>
                  </label>
                  {errors.terms ? (
                    <p className="field-error">{errors.terms}</p>
                  ) : null}

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={processing}
                      className="btn-pink min-w-[260px] disabled:opacity-70"
                    >
                      {processing ? (
                        <>
                          <span className="h-3.5 w-3.5 animate-spin rounded-full border border-cream/40 border-t-cream" />
                          Confirming…
                        </>
                      ) : (
                        <>
                          Confirm &amp; pay {formatLKR(totals.total)}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(3)}
                      className="text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
                    >
                      Back to details
                    </button>
                  </div>

                  <p className="mt-6 text-[11px] leading-relaxed text-muted">
                    This is a demonstration checkout — no card is charged. Our
                    reservations team will be in touch to confirm your stay.
                  </p>
                </form>
              ) : null}
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <BookingSummary
              room={room}
              checkIn={checkIn}
              checkOut={checkOut}
              nights={nights}
              adults={adults}
              children={children}
            />
            <p className="mt-5 text-center text-[12px] text-muted">
              Questions?{" "}
              <a
                href="tel:+94742021777"
                className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-pink"
              >
                +94 74 202 1777
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stepper({
  step,
  onStepClick,
}: {
  step: Step;
  onStepClick: (step: Step) => void;
}) {
  return (
    <ol className="grid grid-cols-4 border-y border-ink/15">
      {STEPS.map((item) => {
        const active = step === item.id;
        const complete = step > item.id;
        return (
          <li key={item.id} className="relative">
            <button
              type="button"
              disabled={!complete}
              onClick={() => onStepClick(item.id)}
              aria-current={active ? "step" : undefined}
              className={`w-full py-4 pr-2 text-left transition-colors ${
                complete ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span
                className={`block text-[9px] uppercase tracking-[0.2em] ${
                  active || complete ? "text-pink" : "text-muted/60"
                }`}
              >
                0{item.id}
              </span>
              <span
                className={`mt-1 block truncate font-display text-[13px] leading-tight sm:text-[15px] ${
                  active
                    ? "text-ink"
                    : complete
                      ? "text-ink/70 hover:text-pink"
                      : "text-muted/55"
                }`}
              >
                {item.label}
              </span>
            </button>
            <span
              className={`absolute inset-x-0 bottom-0 h-[2px] ${
                step >= item.id ? "bg-pink" : "bg-transparent"
              }`}
            />
          </li>
        );
      })}
    </ol>
  );
}

function StepHeading({
  eyebrow,
  title,
  note,
}: {
  eyebrow: string;
  title: string;
  note: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <p className="eyebrow text-pink">{eyebrow}</p>
        <h2 className="display mt-3 text-[clamp(2rem,4.6vw,3rem)]">{title}</h2>
      </div>
      <p className="text-[10px] uppercase tracking-[0.18em] text-muted sm:pb-1.5 sm:text-right">
        {note}
      </p>
    </div>
  );
}

function StepNav({
  onBack,
  onNext,
  nextLabel,
  submit = false,
  disabled = false,
}: {
  onBack: () => void;
  onNext?: () => void;
  nextLabel: string;
  submit?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="mt-10 flex flex-col-reverse items-stretch gap-3 border-t border-ink/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center justify-center gap-2 border border-ink/20 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink/50"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back
      </button>
      <button
        type={submit ? "submit" : "button"}
        onClick={submit ? undefined : onNext}
        disabled={disabled}
        className="btn-pink min-w-[240px] disabled:opacity-40"
      >
        {nextLabel}
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
