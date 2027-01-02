/** @jest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { BentoGrid } from '../src/components/Animations/BentoGrid';

jest.mock('next/link', () => {
  const React = require('react');
  const LinkMock = React.forwardRef(({ href, children, ...props }, ref) =>
    React.createElement('a', { ...props, href, ref }, children)
  );
  LinkMock.displayName = 'LinkMock';
  return { __esModule: true, default: LinkMock };
});

const PackageIcon = (props) => <svg {...props} />;

describe('minimal capability bento grid', () => {
  it('renders linked capability cards with a responsive bento span and glowing edge', () => {
    render(
      <BentoGrid
        items={[
          {
            id: 'ftl',
            title: 'Full Truck Load',
            description: 'Dedicated freight for large shipments.',
            badge: 'Dedicated Fleet',
            href: '/services',
            featured: true,
            featuredLabel: 'Featured linehaul',
            colSpan: 2,
            rowSpan: 2,
            icon: PackageIcon,
            features: ['Direct transit'],
          },
          {
            id: 'industrial',
            title: 'Industrial Cargo',
            description: 'Scheduled factory freight.',
            href: '/services',
          },
        ]}
      />
    );

    const fullTruckLoad = screen.getByRole('link', { name: /Full Truck Load/ });
    expect(fullTruckLoad.getAttribute('href')).toBe('/services');
    expect(fullTruckLoad.className).toContain('glow-edge');
    expect(fullTruckLoad.parentElement.className).toContain('lg:col-span-2');
    expect(fullTruckLoad.parentElement.className).toContain('lg:row-span-2');
    expect(screen.getByText('Featured linehaul')).toBeTruthy();
    expect(screen.getByText('Dedicated Fleet')).toBeTruthy();
    expect(screen.getByRole('link', { name: /Industrial Cargo/ }).parentElement.className).not.toContain('lg:col-span-2');
  });

  it('centers a single filtered service card in a narrower responsive column', () => {
    render(
      <BentoGrid
        cols={1}
        items={[
          {
            id: 'ftl',
            title: 'Full Truck Load',
            description: 'Dedicated freight for large shipments.',
            href: '/services',
          },
        ]}
      />
    );

    const fullTruckLoad = screen.getByRole('link', { name: /Full Truck Load/ });
    expect(fullTruckLoad.parentElement.className).toContain('mx-auto');
    expect(fullTruckLoad.parentElement.className).toContain('max-w-4xl');
  });
});
