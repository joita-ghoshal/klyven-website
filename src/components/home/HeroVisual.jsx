import {
  Boxes,
  CalendarCheck,
  ChartColumn,
  ReceiptText,
  Sparkles,
  Wallet,
} from 'lucide-react';

/**
 * Abstract "unified business suite" illustration built from CSS + icons.
 * Purely decorative (aria-hidden) — it is not a screenshot of any product.
 */

const TILES = [
  { label: 'Billing & GST', icon: ReceiptText, tint: 'cyan' },
  { label: 'Inventory', icon: Boxes, tint: 'blue' },
  { label: 'Appointments', icon: CalendarCheck, tint: 'violet' },
  { label: 'Payments', icon: Wallet, tint: 'cyan' },
];

const ROWS = [
  { name: 'Klyven Salon CRM', note: 'Appointments & billing', tint: 'cyan', value: '86%' },
  { name: 'Klyven Retail POS', note: 'Billing & stock', tint: 'blue', value: '72%' },
  { name: 'Klyven Pay', note: 'Payment tracking', tint: 'violet', value: '64%' },
];

const BAR_HEIGHTS = ['38%', '58%', '46%', '74%', '92%'];

export default function HeroVisual() {
  return (
    <div className="hv" aria-hidden="true">
      <div className="hv__halo" />

      <div className="hv__card hv__main">
        <div className="hv__chrome">
          <span className="hv__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="hv__addr">Klyven Workspace</span>
          <span className="hv__chrome-spacer" />
        </div>

        <div className="hv__body">
          <div className="hv__head">
            <div>
              <p className="hv__eyebrow">Unified business suite</p>
              <p className="hv__heading">Every operation, one calm view.</p>
            </div>
            <span className="hv__chip">
              <span className="hv__chip-dot" />
              Connected
            </span>
          </div>

          <div className="hv__tiles">
            {TILES.map((tile) => {
              const Icon = tile.icon;
              return (
                <div key={tile.label} className={`hv__tile hv__tile--${tile.tint}`}>
                  <span className="hv__tile-icon">
                    <Icon strokeWidth={1.9} />
                  </span>
                  <span className="hv__tile-label">{tile.label}</span>
                  <span className="hv__bars">
                    {BAR_HEIGHTS.map((height, index) => (
                      <i key={height} style={{ height }} className={index === BAR_HEIGHTS.length - 1 ? 'is-peak' : undefined} />
                    ))}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="hv__rows">
            {ROWS.map((row) => (
              <div key={row.name} className="hv__row">
                <span className={`hv__row-icon hv__row-icon--${row.tint}`}>
                  <ChartColumn strokeWidth={1.9} />
                </span>
                <span className="hv__row-text">
                  <strong>{row.name}</strong>
                  <span>{row.note}</span>
                </span>
                <span className="hv__row-bar">
                  <i style={{ width: row.value }} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hv__float hv__float--products">
        <span className="hv__float-icon hv__float-icon--blue">
          <Boxes strokeWidth={1.9} />
        </span>
        <span className="hv__float-text">
          <strong>Product Suite</strong>
          <span>7 core products</span>
        </span>
      </div>

      <div className="hv__float hv__float--ai">
        <span className="hv__float-icon hv__float-icon--violet">
          <Sparkles strokeWidth={1.9} />
        </span>
        <span className="hv__float-text">
          <strong>Klyven AI Assistant</strong>
          <span>AI-powered business support</span>
        </span>
      </div>
    </div>
  );
}
