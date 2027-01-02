/** @jest-environment jsdom */
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { CapabilityFilterTabs } from '../src/components/Animations/CapabilityFilterTabs';

describe('gliding capability filter pill', () => {
  it('marks the active filter and changes category when another pill is selected', () => {
    const onChange = jest.fn();

    render(
      <CapabilityFilterTabs
        tabs={[
          { value: 'all', label: 'All capabilities' },
          { value: 'ftl', label: 'FTL' },
        ]}
        value="all"
        onChange={onChange}
        layoutId="test-capability-pill"
      />
    );

    expect(screen.getByRole('button', { name: 'All capabilities' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'FTL' }).getAttribute('aria-pressed')).toBe('false');

    fireEvent.click(screen.getByRole('button', { name: 'FTL' }));
    expect(onChange).toHaveBeenCalledWith('ftl');
  });
});
