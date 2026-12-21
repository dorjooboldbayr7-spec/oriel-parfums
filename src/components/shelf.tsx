import { useEffect, useRef, useState } from "react";

import { scents, type Scent } from "../scents";

type ShelfProps = { onReserve: (scentId: string) => void };

export function ShelfSection({ onReserve }: ShelfProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = openId ? scents.find((scent) => scent.id === openId) ?? null : null;
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  return (
    <section aria-labelledby="shelf-title" className="o-shelf" id="shelf">
      <div className="o-shelf__head">
        <h2 className="o-shelf__title" id="shelf-title">
          The glass shelf.
        </h2>
        <p className="o-shelf__lede">
          Tap a bottle to see its price and notes. Every scent comes in 30, 50 and 100 ml.
        </p>
      </div>

      <div className="o-shelf__scroller">
        <div className="o-shelf__stage">
          <img
            alt="Six Oriel perfume bottles standing on a backlit glass shelf"
            className="o-shelf__photo"
            height={1357}
            src="./assets/shelf/shelf.webp"
            width={2400}
          />
          {scents.map((scent, index) => (
            <button
              aria-haspopup="dialog"
              aria-label={`Open ${scent.name}`}
              className="o-hotspot"
              data-active={openId === scent.id ? "" : undefined}
              key={scent.id}
              onClick={(event) => {
                lastTrigger.current = event.currentTarget;
                setOpenId(scent.id);
              }}
              style={{ left: `${scent.hotspot.x}%`, top: `${scent.hotspot.y}%` }}
              type="button"
            >
              <span aria-hidden="true" className="o-hotspot__ring" />
              <span className="o-hotspot__label">
                <span className="o-hotspot__index">{String(index + 1).padStart(2, "0")}</span>
                {scent.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <ul aria-label="All scents" className="o-shelf__list">
        {scents.map((scent) => (
          <li key={scent.id}>
            <button
              className="o-shelf__list-item"
              onClick={(event) => {
                lastTrigger.current = event.currentTarget;
                setOpenId(scent.id);
              }}
              type="button"
            >
              <span>{scent.name}</span>
              <span className="o-shelf__from">from &#8364;{scent.prices[0].eur}</span>
            </button>
          </li>
        ))}
      </ul>

      {open ? (
        <ScentDrawer
          onClose={() => {
            setOpenId(null);
            lastTrigger.current?.focus();
          }}
          onReserve={() => {
            setOpenId(null);
            onReserve(open.id);
          }}
          scent={open}
        />
      ) : null}
    </section>
  );
}

type DrawerProps = { scent: Scent; onClose: () => void; onReserve: () => void };

function ScentDrawer({ scent, onClose, onReserve }: DrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>("button, a[href]");
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="o-drawer">
      <button aria-label="Close" className="o-drawer__backdrop" onClick={onClose} tabIndex={-1} type="button" />
      <div aria-labelledby="drawer-title" aria-modal="true" className="o-drawer__panel" ref={panelRef} role="dialog">
        <button className="o-drawer__close" onClick={onClose} ref={closeRef} type="button">
          Close
        </button>
        <div className="o-drawer__media">
          <img alt={`${scent.name} perfume bottle`} height={1168} src={scent.image} width={880} />
        </div>
        <div className="o-drawer__body">
          <p className="o-drawer__meta">
            <img alt="" className="o-icon" height={18} src="./assets/icons/drop.png" width={18} />
            {scent.concentration} &#183; {scent.batch}
          </p>
          <h3 className="o-drawer__name" id="drawer-title">
            {scent.name}
          </h3>
          <p className="o-drawer__family">{scent.family}</p>
          <p className="o-drawer__desc">{scent.description}</p>

          <dl className="o-prices">
            {scent.prices.map((price) => (
              <div className="o-prices__row" key={price.ml}>
                <dt>
                  <img alt="" className="o-icon" height={16} src="./assets/icons/bottle.png" width={16} />
                  {price.ml} ml
                </dt>
                <dd>&#8364;{price.eur}</dd>
              </div>
            ))}
          </dl>

          <div className="o-notes">
            <NoteRow label="Top" notes={scent.notes.top} />
            <NoteRow label="Heart" notes={scent.notes.heart} />
            <NoteRow label="Base" notes={scent.notes.base} />
          </div>

          <div className="o-facts">
            <div className="o-facts__item">
              <img alt="" className="o-icon" height={18} src="./assets/icons/bars.png" width={18} />
              <span className="o-facts__label">Intensity</span>
              <span aria-label={`${scent.intensity} out of 5`} className="o-meter" role="img">
                {[1, 2, 3, 4, 5].map((step) => (
                  <span data-on={step <= scent.intensity ? "" : undefined} key={step} />
                ))}
              </span>
            </div>
            <div className="o-facts__item">
              <img alt="" className="o-icon" height={18} src="./assets/icons/clock.png" width={18} />
              <span className="o-facts__label">Lasts</span>
              <span>{scent.longevity}</span>
            </div>
          </div>

          <button className="o-drawer__reserve" onClick={onReserve} type="button">
            <span className="o-drawer__reserve-fill" aria-hidden="true" />
            <span className="o-drawer__reserve-text">Reserve {scent.name}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function NoteRow({ label, notes }: { label: string; notes: string[] }) {
  return (
    <div className="o-notes__row">
      <span className="o-notes__label">{label}</span>
      <span className="o-notes__list">{notes.join(", ")}</span>
    </div>
  );
}
