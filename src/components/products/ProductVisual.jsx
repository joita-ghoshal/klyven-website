import {
  ArrowLeftRight,
  Bot,
  Boxes,
  CalendarCheck,
  Check,
  ClipboardCheck,
  Clock,
  GraduationCap,
  MessageCircle,
  ReceiptIndianRupee,
  ScanBarcode,
  Sparkles,
  TriangleAlert,
  Truck,
  UserCheck,
  Wallet,
} from 'lucide-react';
import cx from '../../utils/cx.js';
import './ProductVisual.css';

/**
 * Abstract, CSS-drawn product illustration (never a stock photo or fake
 * screenshot). Purely decorative — hidden from assistive technology.
 * No currency amounts are drawn inside the artwork.
 */

const TITLES = {
  salon: 'Salon overview',
  retail: 'Billing counter',
  gym: 'Memberships',
  edu: 'Campus overview',
  inventory: 'Stock levels',
  pay: 'Transactions',
  ai: 'AI assistant',
};

const bar = (width, variant = '') => (
  <i className={cx('pv-line', variant && `pv-line--${variant}`)} style={{ width }} />
);

function SalonBody() {
  return (
    <>
      <div className="pv-days">
        {['M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
          <span key={`${day}-${index}`} className={cx('pv-day', index === 2 && 'is-active')}>
            <em>{day}</em>
            <i />
          </span>
        ))}
      </div>
      <div className="pv-row">
        <span className="pv-ico">
          <CalendarCheck />
        </span>
        <span className="pv-lines">
          {bar('58%', 'accent')}
          {bar('84%')}
        </span>
        <Check className="pv-check" />
      </div>
      <div className="pv-split">
        <div className="pv-tile">
          <span className="pv-ico">
            <ReceiptIndianRupee />
          </span>
          <span className="pv-lines">
            {bar('62%', 'dark')}
            {bar('88%')}
          </span>
        </div>
        <div className="pv-tile">
          <span className="pv-ico">
            <UserCheck />
          </span>
          <span className="pv-lines">
            {bar('50%', 'dark')}
            {bar('76%')}
          </span>
        </div>
      </div>
    </>
  );
}

function RetailBody() {
  return (
    <>
      {['78%', '54%', '68%'].map((width, index) => (
        <div className="pv-row" key={width}>
          <span className="pv-ico">
            {index === 0 ? <ScanBarcode /> : <span className="pv-bullet" />}
          </span>
          <span className="pv-lines">
            {bar(width, index === 0 ? 'accent' : '')}
            {bar(`${Number.parseInt(width, 10) - 22}%`)}
          </span>
          <span className="pv-pill" />
        </div>
      ))}
      <div className="pv-barcode">
        {Array.from({ length: 24 }).map((_, index) => (
          <i key={index} style={{ height: `${8 + ((index * 5) % 9)}px` }} />
        ))}
      </div>
    </>
  );
}

function GymBody() {
  return (
    <>
      <div className="pv-member">
        <span className="pv-avatar">
          <UserCheck />
        </span>
        <span className="pv-lines">
          {bar('52%', 'accent')}
          {bar('78%')}
        </span>
        <span className="pv-chip">
          <Check />
          Active
        </span>
      </div>
      <div className="pv-week">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
          <span key={index} className={cx('pv-week__day', [0, 2, 4, 5].includes(index) && 'is-on')}>
            <em>{day}</em>
            <Check />
          </span>
        ))}
      </div>
    </>
  );
}

function EduBody() {
  return (
    <>
      <div className="pv-split pv-split--3">
        <div className="pv-tile pv-tile--col">
          <span className="pv-ico">
            <GraduationCap />
          </span>
          {bar('80%', 'dark')}
          {bar('56%')}
        </div>
        <div className="pv-tile pv-tile--col">
          <span className="pv-ico">
            <ReceiptIndianRupee />
          </span>
          {bar('68%', 'accent')}
          {bar('46%')}
        </div>
        <div className="pv-tile pv-tile--col">
          <span className="pv-ico">
            <ClipboardCheck />
          </span>
          {bar('74%', 'dark')}
          {bar('60%')}
        </div>
      </div>
      <div className="pv-row">
        <span className="pv-ico">
          <MessageCircle />
        </span>
        <span className="pv-lines">
          {bar('44%', 'accent')}
          {bar('86%')}
        </span>
        <Check className="pv-check" />
      </div>
    </>
  );
}

function InventoryBody() {
  const rows = [
    { icon: Boxes, width: '68%', fill: '76%', warn: false },
    { icon: Truck, width: '56%', fill: '52%', warn: false },
    { icon: TriangleAlert, width: '62%', fill: '22%', warn: true },
  ];

  return (
    <>
      {rows.map((row) => {
        const Icon = row.icon;
        return (
          <div className="pv-row pv-row--stock" key={row.width}>
            <span className={cx('pv-ico', row.warn && 'pv-ico--warn')}>
              <Icon />
            </span>
            <span className="pv-lines">
              {bar(row.width, row.warn ? 'warn' : 'dark')}
              <span className="pv-progress">
                <i className={cx(row.warn && 'is-warn')} style={{ width: row.fill }} />
              </span>
            </span>
            {row.warn ? <span className="pv-chip pv-chip--warn">Low stock</span> : null}
          </div>
        );
      })}
    </>
  );
}

function PayBody() {
  return (
    <>
      <div className="pv-row">
        <span className="pv-ico">
          <Wallet />
        </span>
        <span className="pv-lines">
          {bar('46%', 'accent')}
          {bar('72%')}
        </span>
        <span className="pv-chip">
          <Check />
          Paid
        </span>
      </div>
      <div className="pv-row">
        <span className="pv-ico">
          <ArrowLeftRight />
        </span>
        <span className="pv-lines">
          {bar('54%', 'dark')}
          {bar('64%')}
        </span>
        <span className="pv-chip pv-chip--muted">
          <Clock />
          Pending
        </span>
      </div>
      <div className="pv-chart">
        {[38, 62, 46, 78, 54, 90, 66].map((height, index) => (
          <i key={index} className={cx(index === 5 && 'is-peak')} style={{ height: `${height}%` }} />
        ))}
      </div>
    </>
  );
}

function AiBody() {
  return (
    <div className="pv-chat-thread">
      <div className="pv-chat pv-chat--bot">
        <span className="pv-chat-avatar">
          <Bot />
        </span>
        <span className="pv-bubble">Hi! How can I help?</span>
      </div>
      <div className="pv-chat pv-chat--user">
        <span className="pv-bubble">I have a question</span>
      </div>
      <div className="pv-chat pv-chat--bot">
        <span className="pv-chat-avatar pv-chat-avatar--accent">
          <Sparkles />
        </span>
        <span className="pv-bubble pv-bubble--typing">
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

const BODIES = {
  salon: SalonBody,
  retail: RetailBody,
  gym: GymBody,
  edu: EduBody,
  inventory: InventoryBody,
  pay: PayBody,
  ai: AiBody,
};

export default function ProductVisual({ variant = 'salon', accent = 'cyan', className }) {
  const Body = BODIES[variant] ?? SalonBody;

  return (
    <div
      className={cx('pvisual', `pvisual--${accent}`, `pvisual--${variant}`, className)}
      aria-hidden="true"
    >
      <span className="pvisual__glow" />
      <div className="pvisual__window">
        <div className="pvisual__bar">
          <span className="pvisual__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pvisual__title">{TITLES[variant] ?? 'Illustration'}</span>
          <span className="pvisual__tag">Illustrative</span>
        </div>
        <div className="pvisual__body">
          <Body />
        </div>
      </div>
    </div>
  );
}
