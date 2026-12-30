import { units } from '../lib/banner-units';

type Unit = typeof units[keyof typeof units];
const used = new Set<Unit>();

function mountAd(slot: HTMLElement, unit: Unit) {
  used.add(unit);
  const { key, width, height } = unit;
  const frame = document.createElement('iframe');
  frame.title = slot.getAttribute('aria-label') || 'Advertisement';
  frame.width = String(width);
  frame.height = String(height);
  frame.loading = 'lazy';
  frame.referrerPolicy = 'origin';
  // The vendor writes to a nested iframe and needs a real origin. Keep that
  // origin separate from the directory and prevent top-level navigation.
  frame.sandbox.add('allow-scripts', 'allow-same-origin', 'allow-popups');
  frame.src = 'https://display.bartrivianow.com/' + key;
  slot.append(frame);

  return frame;
}

function observeAd(slot: HTMLElement) {
  const formats = slot.dataset.displayAd === 'rectangle'
    ? [units.rectangle]
    : [units.wide, units.medium, units.narrow];
  const label = slot.querySelector('small')!;
  label.hidden = true;
  slot.hidden = false;
  let frame: HTMLIFrameElement | undefined;

  // Hidden list breaks have zero width until enough results are available.
  function fit(width: number) {
    if (!frame) {
      const unit = formats.find(u => !used.has(u) && u.width <= width);
      if (!unit) return;
      frame = mountAd(slot, unit);
    }
    label.hidden = frame.hidden = Number(frame.width) > width;
  }
  fit(slot.clientWidth);
  new ResizeObserver(([entry]) => fit(entry.contentRect.width)).observe(slot);
}

if (location.hostname === 'bartrivianow.com' || location.hostname === 'www.bartrivianow.com') {
  for (const slot of document.querySelectorAll<HTMLElement>('[data-display-ad]')) {
    observeAd(slot);
  }
}
