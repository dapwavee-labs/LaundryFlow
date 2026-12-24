import React, { useEffect, useState } from 'react';
import { CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';
import type { LaundryService, OrderRequestPayload } from '@laundryflow/shared-types';
import { Button } from './Button';

export interface OrderRequestLabels {
  heading: string;
  subheading: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  serviceLabel: string;
  quantityLabel: string;
  quantityPlaceholder: string;
  pickupLabel: string;
  addressLabel: string;
  addressPlaceholder: string;
  notesLabel: string;
  notesPlaceholder: string;
  reviewCta: string;
  submitCta: string;
  backCta: string;
  summaryTitle: string;
  disclaimer: string;
  successTitle: string;
  successMessage: string;
  anotherCta: string;
  weightNotice: string;
}

export interface OrderRequestFormProps {
  services: LaundryService[];
  selectedServiceId?: string;
  labels: OrderRequestLabels;
  onSubmitOrder?: (payload: OrderRequestPayload) => Promise<{ orderCode?: string } | void> | void;
}

export const OrderRequestForm: React.FC<OrderRequestFormProps> = ({
  services,
  selectedServiceId,
  labels,
  onSubmitOrder,
}) => {
  const [step, setStep] = useState<'form' | 'summary' | 'done'>('form');
  const [submitting, setSubmitting] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<OrderRequestPayload>({
    customerName: '',
    customerPhone: '',
    serviceId: selectedServiceId ?? services[0]?.id ?? '',
    estimatedQuantity: '',
    pickupRequested: false,
    pickupAddress: '',
    notes: '',
  });

  useEffect(() => {
    if (selectedServiceId) {
      setForm((prev) => ({ ...prev, serviceId: selectedServiceId }));
    }
  }, [selectedServiceId]);

  const selectedService = services.find((s) => s.id === form.serviceId);

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.customerName.trim() || !form.customerPhone.trim()) {
      setError(labels.nameLabel + ' & ' + labels.phoneLabel + ' required.');
      return;
    }
    if (form.pickupRequested && !form.pickupAddress?.trim()) {
      setError(labels.addressLabel + ' required.');
      return;
    }
    setStep('summary');
  };

  const handleConfirm = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const result = await onSubmitOrder?.(form);
      if (result && typeof result === 'object' && result.orderCode) {
        setGeneratedCode(result.orderCode);
      } else {
        setGeneratedCode(null);
      }
      setStep('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit order request.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-[var(--lf-line-strong)] bg-[var(--lf-off-white)] px-4 py-3 text-sm text-[var(--lf-charcoal)] placeholder:text-[var(--lf-muted)]/70 focus:border-[var(--lf-primary)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--lf-primary)]/20';

  if (step === 'done') {
    return (
      <div className="rounded-[var(--lf-radius-lg)] border border-[var(--lf-line)] bg-white p-8 text-center shadow-[var(--lf-shadow-card)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-[var(--lf-primary)]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-[var(--lf-ink)]">{labels.successTitle}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--lf-muted)]">
          {labels.successMessage}
        </p>
        {generatedCode && (
          <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--lf-soft-blue)] px-5 py-2 text-sm font-bold text-[var(--lf-ink)]">
            {generatedCode}
          </div>
        )}
        <div className="mt-7">
          <Button
            variant="outline"
            onClick={() => {
              setStep('form');
              setForm({
                customerName: '',
                customerPhone: '',
                serviceId: services[0]?.id ?? '',
                estimatedQuantity: '',
                pickupRequested: false,
                pickupAddress: '',
                notes: '',
              });
            }}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {labels.anotherCta}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--lf-radius-lg)] border border-[var(--lf-line)] bg-white p-6 sm:p-8 shadow-[var(--lf-shadow-card)]">
      <h3 className="text-2xl font-bold tracking-[-0.02em] text-[var(--lf-ink)]">
        {step === 'summary' ? labels.summaryTitle : labels.heading}
      </h3>
      <p className="mt-1.5 text-sm text-[var(--lf-muted)]">{labels.subheading}</p>

      {error && (
        <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      {step === 'form' ? (
        <form onSubmit={handleReview} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-[var(--lf-ink)]">
              {labels.nameLabel}
              <input
                type="text"
                required
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                placeholder={labels.namePlaceholder}
                className={inputClass}
              />
            </label>
            <label className="block text-xs font-semibold text-[var(--lf-ink)]">
              {labels.phoneLabel}
              <input
                type="tel"
                required
                value={form.customerPhone}
                onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                placeholder={labels.phonePlaceholder}
                className={inputClass}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-[var(--lf-ink)]">
              {labels.serviceLabel}
              <select
                value={form.serviceId}
                onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
                className={inputClass}
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title} — {s.priceLabel}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-semibold text-[var(--lf-ink)]">
              {labels.quantityLabel}
              <input
                type="text"
                value={form.estimatedQuantity}
                onChange={(e) => setForm({ ...form, estimatedQuantity: e.target.value })}
                placeholder={labels.quantityPlaceholder}
                className={inputClass}
              />
            </label>
          </div>

          <label className="flex items-center gap-3 rounded-xl border border-[var(--lf-line)] bg-[var(--lf-off-white)] px-4 py-3 text-sm font-medium text-[var(--lf-ink)] cursor-pointer">
            <input
              type="checkbox"
              checked={form.pickupRequested}
              onChange={(e) => setForm({ ...form, pickupRequested: e.target.checked })}
              className="h-4 w-4 rounded accent-[var(--lf-primary)]"
            />
            <span>{labels.pickupLabel}</span>
          </label>

          {form.pickupRequested && (
            <label className="block text-xs font-semibold text-[var(--lf-ink)]">
              {labels.addressLabel}
              <textarea
                rows={2}
                required
                value={form.pickupAddress}
                onChange={(e) => setForm({ ...form, pickupAddress: e.target.value })}
                placeholder={labels.addressPlaceholder}
                className={inputClass}
              />
            </label>
          )}

          <label className="block text-xs font-semibold text-[var(--lf-ink)]">
            {labels.notesLabel}
            <textarea
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder={labels.notesPlaceholder}
              className={inputClass}
            />
          </label>

          <p className="text-xs text-[var(--lf-muted)]">{labels.weightNotice}</p>

          <Button type="submit" size="lg" fullWidth>
            <span>{labels.reviewCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>
      ) : (
        <div className="mt-6 space-y-5">
          <dl className="divide-y divide-[var(--lf-line)] rounded-2xl border border-[var(--lf-line)] bg-[var(--lf-off-white)] px-5 py-2 text-sm">
            <div className="flex justify-between py-3 gap-4">
              <dt className="text-[var(--lf-muted)]">{labels.nameLabel}</dt>
              <dd className="font-semibold text-[var(--lf-ink)] text-right">{form.customerName}</dd>
            </div>
            <div className="flex justify-between py-3 gap-4">
              <dt className="text-[var(--lf-muted)]">{labels.phoneLabel}</dt>
              <dd className="font-semibold text-[var(--lf-ink)] text-right">{form.customerPhone}</dd>
            </div>
            <div className="flex justify-between py-3 gap-4">
              <dt className="text-[var(--lf-muted)]">{labels.serviceLabel}</dt>
              <dd className="font-semibold text-[var(--lf-ink)] text-right">
                {selectedService?.title} ({selectedService?.priceLabel})
              </dd>
            </div>
            <div className="flex justify-between py-3 gap-4">
              <dt className="text-[var(--lf-muted)]">{labels.quantityLabel}</dt>
              <dd className="font-semibold text-[var(--lf-ink)] text-right">
                {form.estimatedQuantity || '—'}
              </dd>
            </div>
            {form.pickupRequested && (
              <div className="flex justify-between py-3 gap-4">
                <dt className="text-[var(--lf-muted)]">{labels.addressLabel}</dt>
                <dd className="font-semibold text-[var(--lf-ink)] text-right max-w-[60%]">
                  {form.pickupAddress}
                </dd>
              </div>
            )}
            {form.notes && (
              <div className="flex justify-between py-3 gap-4">
                <dt className="text-[var(--lf-muted)]">{labels.notesLabel}</dt>
                <dd className="font-medium text-[var(--lf-charcoal)] text-right max-w-[60%]">
                  {form.notes}
                </dd>
              </div>
            )}
          </dl>

          <p className="text-xs text-[var(--lf-muted)]">{labels.disclaimer}</p>

          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => setStep('form')} disabled={submitting}>
              {labels.backCta}
            </Button>
            <Button
              variant="primary"
              className="flex-1"
              onClick={handleConfirm}
              disabled={submitting}
            >
              {submitting ? '...' : labels.submitCta}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
