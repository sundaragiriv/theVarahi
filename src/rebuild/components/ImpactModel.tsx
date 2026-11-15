/**
 * ImpactModel — "what could the same moves be worth to you?"
 *
 * This is the honest version of a savings claim. The visitor supplies their
 * own volumes and costs; the only numbers we supply are results measured on a
 * named engagement (see `levers` in data/record.ts). A realisation slider lets
 * them discount those results, and it starts at half — we would rather the
 * first number they see be conservative.
 *
 * The formula is printed under every result. Nothing is hidden, and nothing is
 * a forecast.
 */
import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { levers } from '../../data/record';
import RevealLines from './RevealLines';

const money = (n: number) =>
  n >= 1_000_000
    ? `$${(n / 1_000_000).toFixed(1)}M`
    : `$${Math.round(n / 1000).toLocaleString('en-US')}k`;

type FieldProps = {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  prefix?: string;
};

const Field: React.FC<FieldProps> = ({ label, value, onChange, min, max, step, suffix, prefix }) => {
  const id = useId();
  return (
    <div className="vn-impact__field">
      <label htmlFor={id}>{label}</label>
      <div className="vn-impact__input">
        {prefix && <span aria-hidden="true">{prefix}</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ''}
          onChange={(e) => {
            const n = Number(e.target.value);
            onChange(Number.isFinite(n) ? Math.min(Math.max(n, 0), max) : 0);
          }}
        />
        {suffix && <span aria-hidden="true">{suffix}</span>}
      </div>
    </div>
  );
};

const ImpactModel: React.FC = () => {
  // Example inputs, deliberately ordinary. The visitor is meant to replace them.
  const [orders, setOrders] = useState(2000);
  const [adminMin, setAdminMin] = useState(25);
  const [rate, setRate] = useState(65);
  const [visits, setVisits] = useState(1500);
  const [ftf, setFtf] = useState(75);
  const [revisitCost, setRevisitCost] = useState(350);
  const [quoteDays, setQuoteDays] = useState(12);
  const [realise, setRealise] = useState(50);
  const realiseId = useId();

  const k = realise / 100;

  // 1 — admin time on service orders
  const adminHoursYr = (orders * 12 * adminMin) / 60;
  const processingSaving = adminHoursYr * rate * levers.processing.rate * k;

  // 2 — return visits avoided. +28% is read as a relative lift on the current
  // rate (the conservative reading), capped at 98%.
  const ftfNow = Math.min(ftf, 100) / 100;
  const ftfNext = Math.min(ftfNow * (1 + levers.firstFix.rate * k), 0.98);
  const revisitsAvoidedYr = Math.max(visits * 12 * (ftfNext - ftfNow), 0);
  const firstFixSaving = revisitsAvoidedYr * revisitCost;

  // 3 — quote-to-order days
  const quoteNext = quoteDays * (1 - levers.quote.rate * k);

  const total = processingSaving + firstFixSaving;

  return (
    <section className="vn-section vn-section--paper vn-impact" aria-labelledby="vn-impact-title">
      <div className="vn-container">
        <div className="vn-impact__intro">
          <p className="vn-eyebrow" id="vn-impact-title">
            Your numbers, our measured results
          </p>
          <RevealLines lines={['What the same moves', 'could be worth to you.']} />
          <p className="vn-impact__lede">
            Put in your own volumes. The only figures we bring are the ones measured on the first
            engagement above, and you decide how much of them to believe.
          </p>
        </div>

        <div className="vn-impact__grid">
          <div className="vn-impact__inputs">
            <fieldset>
              <legend>Service orders</legend>
              <Field label="Orders a month" value={orders} onChange={setOrders} min={0} max={1_000_000} step={100} />
              <Field label="Admin minutes per order" value={adminMin} onChange={setAdminMin} min={0} max={600} step={1} suffix="min" />
              <Field label="Loaded cost per hour" value={rate} onChange={setRate} min={0} max={1000} step={1} prefix="$" />
            </fieldset>
            <fieldset>
              <legend>Field visits</legend>
              <Field label="Visits a month" value={visits} onChange={setVisits} min={0} max={1_000_000} step={100} />
              <Field label="First-time-fix rate today" value={ftf} onChange={setFtf} min={0} max={100} step={1} suffix="%" />
              <Field label="Cost of a return visit" value={revisitCost} onChange={setRevisitCost} min={0} max={100_000} step={10} prefix="$" />
            </fieldset>
            <fieldset>
              <legend>Quotes</legend>
              <Field label="Quote-to-order today" value={quoteDays} onChange={setQuoteDays} min={0} max={365} step={1} suffix="days" />
            </fieldset>

            <div className="vn-impact__realise">
              <label htmlFor={realiseId}>
                Assume you get <strong>{realise}%</strong> of what we measured
              </label>
              <input
                id={realiseId}
                type="range"
                min={10}
                max={100}
                step={5}
                value={realise}
                onChange={(e) => setRealise(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="vn-impact__out" aria-live="polite">
            <p className="vn-impact__total-label">Indicative annual value</p>
            <p className="vn-impact__total">{money(total)}</p>

            <div className="vn-impact__rows">
              <div className="vn-impact__row">
                <p className="vn-impact__row-head">
                  <span>Service-order admin</span>
                  <strong>{money(processingSaving)}</strong>
                </p>
                <p className="vn-impact__why">
                  {Math.round(adminHoursYr).toLocaleString('en-US')} h/yr × ${rate} ×{' '}
                  {levers.processing.rate * 100}% measured × {realise}%
                </p>
              </div>
              <div className="vn-impact__row">
                <p className="vn-impact__row-head">
                  <span>Return visits avoided</span>
                  <strong>{money(firstFixSaving)}</strong>
                </p>
                <p className="vn-impact__why">
                  First-time fix {Math.round(ftfNow * 100)}% → {Math.round(ftfNext * 100)}% ·{' '}
                  {Math.round(revisitsAvoidedYr).toLocaleString('en-US')} visits/yr × ${revisitCost}
                </p>
              </div>
              <div className="vn-impact__row">
                <p className="vn-impact__row-head">
                  <span>Quote-to-order</span>
                  <strong>
                    {quoteDays} → {quoteNext.toFixed(1)} days
                  </strong>
                </p>
                <p className="vn-impact__why">
                  {levers.quote.rate * 100}% measured cycle reduction × {realise}%
                </p>
              </div>
            </div>

            <p className="vn-impact__fine">
              Arithmetic on your inputs and the results measured across the Argano CX engagements
              in the record above. It is not a forecast. Every estate is different, and we will tell you on the first call which of
              these levers actually applies to yours.
            </p>

            <Link className="vn-button vn-button--primary vn-impact__cta" to="/engage">
              <span>Bring these numbers to us</span>
              <ArrowRight size={17} strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactModel;
