import React from 'react';

/**
 * Section divider: a hairline with a small label, used to open a section
 * (replaces the old pill badges). `align="center"` flanks the label with
 * lines; `align="left"` puts the label first and lets the line run out.
 */
export default function SectionDivider({ icon = null, children, align = 'center', className = '' }) {
  return (
    <div className={`section-divider section-divider--${align} ${className}`.trim()} role="separator" aria-label={typeof children === 'string' ? children : undefined}>
      {align === 'center' && <span className="section-divider__line" aria-hidden="true" />}
      <span className="section-divider__label">
        {icon}
        {children}
      </span>
      <span className="section-divider__line" aria-hidden="true" />
    </div>
  );
}
