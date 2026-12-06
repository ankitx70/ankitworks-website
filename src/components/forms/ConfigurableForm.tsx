import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { netlifySubmit, validateEmail } from '@/lib/formSubmit';

export interface FieldConfig {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'textarea' | 'select';
  options?: string[];
  required?: boolean;
  optional?: boolean;
  placeholder?: string;
  half?: boolean;
}

interface ConfigurableFormProps {
  formName: string;
  fields: FieldConfig[];
  submitLabel: string;
  successTitle: string;
  successMessage: string;
}

const inputClass =
  'w-full rounded-xl border border-white/15 bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/60 outline-none transition-colors duration-200 focus:border-lime focus:ring-1 focus:ring-lime';

function Label({ htmlFor, children, required }: { htmlFor: string; children: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block font-display text-sm font-medium text-paper">
      {children}
      {required ? (
        <span className="ml-1 text-lime" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="ml-2 text-xs font-normal text-muted">(optional)</span>
      )}
    </label>
  );
}

export function ConfigurableForm({
  formName,
  fields,
  submitLabel,
  successTitle,
  successMessage,
}: ConfigurableFormProps) {
  const initial: Record<string, string> = {};
  fields.forEach((f) => {
    initial[f.name] = '';
  });

  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const setValue = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => {
      if (!e[name]) return e;
      const next = { ...e };
      delete next[name];
      return next;
    });
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    for (const field of fields) {
      const value = values[field.name].trim();
      if (field.required !== false && field.optional !== true && !value) {
        next[field.name] = 'This field is required.';
      } else if (field.type === 'email' && value && !validateEmail(value)) {
        next[field.name] = 'Please enter a valid email address.';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    if (!validate()) return;

    setStatus('submitting');
    const payload: Record<string, string> = { ...values, __formName: formName };
    fields.forEach((f) => {
      if (f.type === 'select') {
        payload[`labels.${f.name}`] = values[f.name];
        delete payload[f.name];
      }
    });
    const result = await netlifySubmit(payload);
    if (result.ok) {
      setStatus('success');
    } else {
      setStatus('error');
      setServerMessage(result.message ?? 'Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-start gap-4 rounded-2xl border border-lime/30 bg-ink-soft p-8"
        role="status"
      >
        <CheckCircle2 className="h-10 w-10 text-lime" />
        <h3 className="font-display text-2xl font-bold tracking-tight text-paper">
          {successTitle}
        </h3>
        <p className="text-sm leading-relaxed text-muted">{successMessage}</p>
        <button
          type="button"
          onClick={() => {
            setValues(initial);
            setStatus('idle');
          }}
          className="font-display text-sm font-semibold text-lime underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      name={formName}
      onSubmit={handleSubmit}
      noValidate
      data-netlify="true"
      className="grid gap-5 sm:grid-cols-2"
    >
      <input type="hidden" name="form-name" value={formName} />
      {fields.map((field) => {
        const isOptional = field.optional === true;
        const id = `${formName}-${field.name}`;
        const spanClass = field.half === false ? 'sm:col-span-2' : '';
        const describedBy = errors[field.name] ? `${id}-error` : undefined;

        return (
          <div key={field.name} className={spanClass}>
            {field.type === 'textarea' ? (
              <>
                <Label htmlFor={id} required={!isOptional}>
                  {field.label}
                </Label>
                <textarea
                  id={id}
                  name={field.name}
                  rows={5}
                  value={values[field.name]}
                  onChange={(e) => setValue(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  aria-invalid={!!errors[field.name]}
                  aria-describedby={describedBy}
                  className={`${inputClass} resize-y`}
                />
              </>
            ) : field.type === 'select' ? (
              <>
                <Label htmlFor={id} required={!isOptional}>
                  {field.label}
                </Label>
                <select
                  id={id}
                  name={field.name}
                  value={values[field.name]}
                  onChange={(e) => setValue(field.name, e.target.value)}
                  aria-invalid={!!errors[field.name]}
                  aria-describedby={describedBy}
                  className={`${inputClass} appearance-none ${values[field.name] ? '' : 'text-muted/60'}`}
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt} className="bg-ink text-paper">
                      {opt}
                    </option>
                  ))}
                </select>
              </>
            ) : (
              <>
                <Label htmlFor={id} required={!isOptional}>
                  {field.label}
                </Label>
                <input
                  id={id}
                  name={field.name}
                  type={field.type === 'email' ? 'email' : 'text'}
                  value={values[field.name]}
                  onChange={(e) => setValue(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  aria-invalid={!!errors[field.name]}
                  aria-describedby={describedBy}
                  className={inputClass}
                />
              </>
            )}
            {errors[field.name] && (
              <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors[field.name]}
              </p>
            )}
          </div>
        );
      })}

      {status === 'error' && (
        <p className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300 sm:col-span-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {serverMessage}
        </p>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="group inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 font-display text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_rgba(199,255,94,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'submitting' ? 'Sending…' : submitLabel}
          {status !== 'submitting' && (
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          )}
        </button>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Required fields are marked with an asterisk. Submissions are delivered through
          Netlify Forms once the site is deployed.
        </p>
      </div>
    </form>
  );
}
