import { useEffect, useState, type FormEvent } from "react";

import { scents } from "../scents";

type ReserveProps = { scentId: string | null };

type Status =
  | { kind: "idle" }
  | { kind: "done"; scentName: string };

export function ReserveSection({ scentId }: ReserveProps) {
  const [scent, setScent] = useState(scentId ?? scents[0].id);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [minDate, setMinDate] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (scentId) setScent(scentId);
  }, [scentId]);

  useEffect(() => {
    setMinDate(new Date().toISOString().slice(0, 10));
  }, []);

  // Concept site: there is no server, so nothing is sent or stored.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const chosen = scents.find((item) => item.id === scent);
    setStatus({ kind: "done", scentName: chosen?.name ?? "" });
  }

  return (
    <section aria-labelledby="reserve-title" className="o-reserve" id="reserve">
      <div className="o-reserve__info">
        <h2 className="o-reserve__title" id="reserve-title">
          Reserve a bottle.
        </h2>
        <p className="o-reserve__lede">
          Choose a scent and size. We set it aside for seven days and you pay when you collect it.
        </p>
        <div className="o-reserve__place">
          <p>
            <img alt="" className="o-icon" height={18} src="./assets/icons/pin.png" width={18} />9 Passage des
            Verriers, 75003 Paris
          </p>
          <p>
            <img alt="" className="o-icon" height={18} src="./assets/icons/clock.png" width={18} />
            Tuesday to Saturday, 11:00 to 20:00
          </p>
        </div>
      </div>

      <div className="o-reserve__frame">
        {status.kind === "done" ? (
          <div aria-live="polite" className="o-reserve__done">
            <p className="o-reserve__done-title">Your {status.scentName} is set aside.</p>
            <p>
              This is a concept site, so no order was sent.
            </p>
            <button className="o-reserve__again" onClick={() => setStatus({ kind: "idle" })} type="button">
              Reserve another bottle
            </button>
          </div>
        ) : (
          <form className="o-form" noValidate={false} onSubmit={onSubmit}>
            <label className="o-field">
              <span className="o-field__label">Name</span>
              <input autoComplete="name" maxLength={80} minLength={2} name="name" required type="text" />
            </label>
            <label className="o-field">
              <span className="o-field__label">Email</span>
              <input autoComplete="email" maxLength={120} name="email" required type="email" />
            </label>
            <label className="o-field">
              <span className="o-field__label">Scent</span>
              <select name="scent" onChange={(event) => setScent(event.target.value)} value={scent}>
                {scents.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="o-field">
              <span className="o-field__label">Size</span>
              <select defaultValue="50" name="size">
                {(scents.find((item) => item.id === scent) ?? scents[0]).prices.map((price) => (
                  <option key={price.ml} value={price.ml}>
                    {price.ml} ml, &#8364;{price.eur}
                  </option>
                ))}
              </select>
            </label>
            <label className="o-field">
              <span className="o-field__label">
                <img alt="" className="o-icon" height={16} src="./assets/icons/calendar.png" width={16} />
                Visit date
              </span>
              <input min={minDate} name="date" required type="date" />
            </label>
            <button className="o-form__submit" type="submit">
              Reserve
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
