/** @jest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { StackingPanels } from '../src/components/Animations/StackingPanels';

const CheckIcon = (props) => <svg {...props} />;

describe('operational stacking panels', () => {
  it('keeps the steps in reading order and pins them into a desktop stack', () => {
    render(
      <StackingPanels
        items={[
          { id: 'match', title: 'Match the vehicle', description: 'Size the vehicle to the cargo.', icon: CheckIcon },
          { id: 'verify', title: 'Verify the driver', description: 'Confirm credentials before dispatch.' },
          { id: 'coordinate', title: 'Coordinate transit', description: 'Keep the shipment moving.' },
        ]}
      />
    );

    const panels = screen.getAllByRole('listitem');
    expect(panels).toHaveLength(3);
    expect(panels[0].textContent).toContain('01');
    expect(panels[1].textContent).toContain('02');
    expect(panels[2].textContent).toContain('03');
    expect(panels[0].className).toContain('lg:sticky');
    expect(panels[1].style.getPropertyValue('--stack-top')).not.toBe('');
  });
});
