'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ type: 'error' | 'success'; message: string } | null>(null);

  const handleChange =
    (field: keyof FormValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: FormErrors = {};
    if (values.name.trim().length < 2) newErrors.name = 'Nama minimal 2 karakter.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
      newErrors.email = 'Format email belum benar.';
    if (values.message.trim().length < 10)
      newErrors.message = 'Ceritakan sedikit lebih detail (min. 10 karakter).';

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setStatus({ type: 'error', message: 'Sepertinya ada yang perlu diperbaiki dulu.' });
      return;
    }

    setStatus({
      type: 'success',
      message: 'Mantap! Pesanmu siap dikirim — aku akan balas secepatnya. ✦',
    });
    setValues({ name: '', email: '', message: '' });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-on-surface/10 bg-surface p-6 shadow-paper"
    >
      <div className="grid gap-4">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-[13px] font-semibold">
            Nama
          </label>
          <input
            id="name"
            type="text"
            value={values.name}
            onChange={handleChange('name')}
            placeholder="Nama kamu"
            autoComplete="name"
            className={`field ${errors.name ? 'is-error' : ''}`}
            aria-invalid={!!errors.name}
          />
          {errors.name && (
            <p className="mt-1 text-[12px] font-semibold text-error">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-[13px] font-semibold">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={handleChange('email')}
            placeholder="nama@email.com"
            autoComplete="email"
            className={`field ${errors.email ? 'is-error' : ''}`}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="mt-1 text-[12px] font-semibold text-error">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-[13px] font-semibold">
            Pesan
          </label>
          <textarea
            id="message"
            rows={4}
            value={values.message}
            onChange={handleChange('message')}
            placeholder="Ceritain project atau ide kamu…"
            className={`field resize-none ${errors.message ? 'is-error' : ''}`}
            aria-invalid={!!errors.message}
          />
          {errors.message && (
            <p className="mt-1 text-[12px] font-semibold text-error">{errors.message}</p>
          )}
        </div>
      </div>

      {status && (
        <p
          className={`mt-4 text-[13px] font-semibold ${
            status.type === 'success' ? 'text-tertiary' : 'text-error'
          }`}
        >
          {status.message}
        </p>
      )}

      <button type="submit" className="btn-primary mt-5 w-full">
        Kirim Pesan
      </button>
      <p className="mt-3 text-center text-[11px] text-on-surface/40">
        Form demo — hubungkan ke Formspree / API kamu sendiri.
      </p>
    </form>
  );
}