/** @jest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Button } from '../src/components/ui/button';

describe('sitewide liquid-glass button surface', () => {
  it('marks the shared Button primitive as a glass action', () => {
    render(<Button>Send request</Button>);

    const button = screen.getByRole('button', { name: 'Send request' });
    expect(button.getAttribute('data-liquid-glass')).toBe('on');
    expect(button.className).toContain('liquid-glass-button');
  });

  it('applies the glass surface to Button-based links', () => {
    render(
      <Button asChild variant="outline">
        <a href="#book">Book shipment</a>
      </Button>
    );

    const link = screen.getByRole('link', { name: 'Book shipment' });
    expect(link.getAttribute('data-liquid-glass')).toBe('on');
    expect(link.className).toContain('liquid-glass-button');
  });

  it('leaves link-style buttons as text actions instead of glass surfaces', () => {
    render(<Button variant="link">View details</Button>);

    const button = screen.getByRole('button', { name: 'View details' });
    expect(button.getAttribute('data-liquid-glass')).toBe('off');
    expect(button.className).not.toContain('liquid-glass-button');
  });
});
