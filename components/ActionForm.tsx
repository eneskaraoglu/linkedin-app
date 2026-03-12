"use client";

import { useState } from "react";

type Field =
  | {
      name: string;
      label: string;
      type?: "text" | "textarea";
      placeholder?: string;
    }
  | {
      name: string;
      label: string;
      type: "select";
      options: Array<{ label: string; value: string }>;
    };

type ActionFormProps = {
  title: string;
  description: string;
  endpoint: string;
  fields: Field[];
  submitLabel: string;
};

export function ActionForm({
  title,
  description,
  endpoint,
  fields,
  submitLabel
}: ActionFormProps) {
  const [status, setStatus] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    setStatus("Working...");

    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus(`Request failed:\n${JSON.stringify(data, null, 2)}`);
        return;
      }

      setStatus(`Success:\n${JSON.stringify(data, null, 2)}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      setStatus(`Network error:\n${message}`);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="card">
      <h2>{title}</h2>
      <p>{description}</p>
      <form
        className="form"
        action={(formData) => {
          void handleSubmit(formData);
        }}
      >
        {fields.map((field) => {
          if (field.type === "select") {
            return (
              <label key={field.name} className="label">
                {field.label}
                <select className="select" name={field.name} defaultValue={field.options[0]?.value}>
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            );
          }

          if (field.type === "textarea") {
            return (
              <label key={field.name} className="label">
                {field.label}
                <textarea
                  className="textarea"
                  name={field.name}
                  placeholder={field.placeholder}
                  required
                />
              </label>
            );
          }

          return (
            <label key={field.name} className="label">
              {field.label}
              <input
                className="input"
                type="text"
                name={field.name}
                placeholder={field.placeholder}
                required
              />
            </label>
          );
        })}

        <button className="button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Please wait..." : submitLabel}
        </button>
      </form>
      {status ? <div className="status">{status}</div> : null}
    </section>
  );
}
