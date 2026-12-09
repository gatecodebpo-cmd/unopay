"use client";

import { useState, type ReactNode } from "react";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "select" | "textarea";
  placeholder?: string;
  options?: string[];
  hint?: string;
  required?: boolean;
  /** pair with the next field on one row */
  pair?: boolean;
};

/** Static enquiry form: validates in the browser, never sends anything. */
export default function RequestForm({
  head,
  fields,
  consent,
  submit,
  note,
  foot,
  done,
}: {
  head?: ReactNode;
  fields: Field[];
  consent: string;
  submit: string;
  note?: ReactNode;
  foot?: string;
  done: string;
}) {
  const [sent, setSent] = useState(false);

  const control = (f: Field) => {
    const id = `f-${f.name}`;
    const common = { id, name: f.name, required: f.required };
    return (
      <label htmlFor={id} key={f.name}>
        {f.label}
        {f.type === "textarea" ? (
          <textarea {...common} placeholder={f.placeholder} />
        ) : f.type === "select" ? (
          <select {...common} defaultValue={f.options?.[0]}>
            {f.options?.map((o) => <option key={o}>{o}</option>)}
          </select>
        ) : (
          <input {...common} type={f.type ?? "text"} placeholder={f.placeholder} autoComplete="off" />
        )}
        {f.hint && <span className="hint">{f.hint}</span>}
      </label>
    );
  };

  const rows: Field[][] = [];
  for (let i = 0; i < fields.length; i++) {
    if (fields[i].pair && fields[i + 1]) rows.push([fields[i], fields[++i]]);
    else rows.push([fields[i]]);
  }

  return (
    <form
      className="xf"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {head}
      {rows.map((r) =>
        r.length === 2 ? (
          <div className="xf-row" key={r[0].name}>{r.map(control)}</div>
        ) : (
          control(r[0])
        ),
      )}
      <label className="chk" htmlFor="f-consent">
        <input id="f-consent" type="checkbox" required />
        <span>{consent}</span>
      </label>
      {note}
      <button type="submit" className="btn btn-primary xf-btn">{submit}</button>
      {sent && <p className="xf-done" role="status">{done}</p>}
      {foot && <p className="xf-foot">{foot}</p>}
    </form>
  );
}
