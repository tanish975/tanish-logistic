/** @jest-environment jsdom */
import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useRouter } from 'next/router';
import { toast } from 'sonner';
import Book from '../pages/book';
import Footer from '../src/components/Layout/Footer';
import BookingsWorkspace from '../src/components/admin/BookingsWorkspace';

jest.mock('next/router', () => ({ useRouter: jest.fn() }));

jest.mock('next/link', () => {
  const React = require('react');
  const LinkMock = React.forwardRef(({ href, children, ...props }, ref) =>
    React.createElement('a', { ...props, href, ref }, children)
  );
  LinkMock.displayName = 'LinkMock';
  return { __esModule: true, default: LinkMock };
});

jest.mock('next/image', () => {
  const React = require('react');
  return {
    __esModule: true,
    default: ({ fill: _fill, sizes: _sizes, priority: _priority, ...props }) =>
      React.createElement('img', props),
  };
});

// Keep this suite focused on footer interactions rather than Framer Motion's
// browser-only IntersectionObserver scroll trigger.
jest.mock('../src/components/magicui/blur-fade', () => {
  const React = require('react');
  return {
    BlurFade: ({ children, className }) =>
      React.createElement('div', { className }, children),
  };
});

jest.mock('@/components/Layout/Metadata', () => ({

  SiteMetadata: () => null,
}));

jest.mock('@/components/Layout/PublicPage', () => {
  const React = require('react');
  return {
    PublicPageHero: ({ children }) => React.createElement(React.Fragment, null, children),
    FinalCta: () => null,
  };
});

jest.mock('@/components/Animations/MovingTruckLoader', () => {
  const React = require('react');
  return {
    MovingTruckLoader: ({ ariaLabel, text, subtext }) =>
      React.createElement(
        'div',
        { role: 'status', 'aria-label': ariaLabel, 'aria-busy': 'true' },
        React.createElement('p', null, text),
        React.createElement('p', null, subtext)
      ),
  };
});

jest.mock('@/components/ui/select', () => {
  const React = require('react');
  return {
    Select: ({ value, onValueChange }) =>
      React.createElement(
        'select',
        {
          id: 'serviceType',
          value: value || '',
          onChange: (event) => onValueChange(event.target.value),
        },
        [
          React.createElement('option', { key: 'empty', value: '' }, 'Select service category'),
          React.createElement(
            'option',
            { key: 'ftl', value: 'Full Truck Load (FTL)' },
            'Full Truck Load (FTL)'
          ),
          React.createElement(
            'option',
            { key: 'industrial', value: 'B2B Industrial Cargo' },
            'B2B Industrial Cargo'
          ),
        ]
      ),
    SelectContent: () => null,
    SelectItem: () => null,
    SelectTrigger: ({ children }) => React.createElement(React.Fragment, null, children),
    SelectValue: () => null,
  };
});

jest.mock('sonner', () => ({
  Toaster: () => null,
  toast: { error: jest.fn(), success: jest.fn() },
}));

const mockRouterPush = jest.fn();
const originalFetch = global.fetch;

beforeEach(() => {
  jest.clearAllMocks();
  useRouter.mockReturnValue({
    pathname: '/book',
    query: {},
    isReady: true,
    push: mockRouterPush,
    replace: jest.fn(),
  });
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.restoreAllMocks();
});

afterAll(() => {
  global.fetch = originalFetch;
});

function activeBookingStep() {
  const progress = screen.getByRole('list', { name: 'Booking progress' });
  return progress.querySelector('[aria-current="step"]');
}

function setField(label, value) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function advanceToReview() {
  setField('Cargo Type / Commodity *', 'Test machinery');
  setField('Approx. Weight (kg) *', '1200');
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  expect(activeBookingStep().textContent).toContain('Route & Schedule');

  setField('Pickup City / Hub *', 'Vadodara');
  setField('Drop City / Destination *', 'Pune');
  setField('Detailed Pickup Address & Landmark *', 'Test pickup location');
  setField('Detailed Drop Address & Receiving Contact *', 'Test delivery location');
  setField('Preferred Loading Date *', '2026-11-10');
  setField('Service Category *', 'Full Truck Load (FTL)');
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  expect(activeBookingStep().textContent).toContain('Shipper Info');

  setField('Company Name / Registered Entity *', 'Example Logistics');
  setField('Contact Person Name *', 'Test Contact');
  setField('Phone Number (with WhatsApp/SMS) *', '0000000000');
  setField('Official Email Address *', 'test@example.com');
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  expect(activeBookingStep().textContent).toContain('Review & Confirm');
}

describe('booking progress and submission feedback', () => {
  it('tracks the active step and keeps the user on the current step when required fields are missing', () => {
    render(<Book />);

    expect(activeBookingStep().textContent).toContain('Cargo Profile');
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(activeBookingStep().textContent).toContain('Cargo Profile');
    expect(toast.error).toHaveBeenCalledWith('Please enter cargo type and weight.');

    advanceToReview();
    expect(activeBookingStep().textContent).toContain('Review & Confirm');
  });

  it('shows an indeterminate pending state only while the booking request is unresolved', async () => {
    let resolveRequest;
    global.fetch.mockImplementation(
      () => new Promise((resolve) => {
        resolveRequest = resolve;
      })
    );

    const { container } = render(<Book />);
    advanceToReview();
    fireEvent.click(screen.getByRole('button', { name: 'Submit Freight Booking' }));

    const form = container.querySelector('form');
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith(
      '/api/add-booking',
      expect.objectContaining({ method: 'POST' })
    );
    expect(form.getAttribute('aria-busy')).toBe('true');
    expect(screen.getByRole('button', { name: 'Submitting request...' }).disabled).toBe(true);
    expect(screen.getByRole('status', { name: 'Submitting booking request' })).toBeTruthy();

    await act(async () => {
      resolveRequest({
        ok: true,
        json: async () => ({ bookingId: 'TEST-BOOKING-42' }),
      });
    });

    await waitFor(() => {
      expect(mockRouterPush).toHaveBeenCalledWith('/thank-you?booking=TEST-BOOKING-42');
      expect(screen.getByRole('button', { name: 'Submit Freight Booking' }).disabled).toBe(false);
    });
    expect(form.hasAttribute('aria-busy')).toBe(false);
    expect(screen.queryByRole('status', { name: 'Submitting booking request' })).toBeNull();
  });

  it('clears the pending state and preserves the form when submission fails', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    global.fetch.mockResolvedValue({
      ok: false,
      json: async () => ({ message: 'Temporary booking service issue' }),
    });

    const { container } = render(<Book />);
    advanceToReview();
    fireEvent.click(screen.getByRole('button', { name: 'Submit Freight Booking' }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Temporary booking service issue');
      expect(screen.getByRole('button', { name: 'Submit Freight Booking' }).disabled).toBe(false);
    });

    expect(container.querySelector('form').hasAttribute('aria-busy')).toBe(false);
    expect(screen.queryByRole('status', { name: 'Submitting booking request' })).toBeNull();
    expect(mockRouterPush).not.toHaveBeenCalled();
  });
});

describe('admin booking loading skeleton', () => {
  it('announces loading and shows non-interactive placeholder rows', () => {
    const noop = jest.fn();
    const { container } = render(
      <BookingsWorkspace
        bookings={[]}
        totalCount={0}
        cancelledCount={0}
        searchInput=""
        setSearchInput={noop}
        statusFilter="all"
        setStatusFilter={noop}
        bookingStatus="loading"
        onRefresh={noop}
        onUpdateStatus={noop}
        onDelete={noop}
        onDeleteAllCancelled={noop}
        updatingBookingId={null}
      />
    );

    const loadingStatus = screen.getByRole('status', { name: 'Loading bookings' });
    expect(loadingStatus.getAttribute('aria-busy')).toBe('true');
    expect(loadingStatus.textContent).toContain('Loading bookings…');
    expect(
      container.querySelector('[role="status"] [aria-hidden="true"] span')
    ).toBeTruthy();
  });
});

describe('admin bookings state distinction', () => {
  it('keeps loading, error, and empty bookings states distinct', () => {
    const props = {
      bookings: [],
      totalCount: 0,
      cancelledCount: 0,
      searchInput: '',
      setSearchInput: jest.fn(),
      statusFilter: 'all',
      setStatusFilter: jest.fn(),
      onRefresh: jest.fn(),
      onUpdateStatus: jest.fn(),
      onDelete: jest.fn(),
      onDeleteAllCancelled: jest.fn(),
      updatingBookingId: null,
    };
    const { rerender } = render(
      <BookingsWorkspace {...props} bookingStatus="error" />
    );

    expect(screen.getByRole('alert').textContent).toContain('Could not load bookings.');
    expect(screen.queryByRole('status', { name: 'Loading bookings' })).toBeNull();

    rerender(<BookingsWorkspace {...props} bookingStatus="ready" />);
    expect(screen.getByText('No bookings found')).toBeTruthy();
    expect(screen.queryByRole('status', { name: 'Loading bookings' })).toBeNull();
  });
});

describe('footer touch and keyboard preview', () => {
  it('keeps one phone link and lets visitors toggle the fleet photo preview', () => {
    render(<Footer />);

    expect(screen.getAllByRole('link', { name: '+91 9924204744' })).toHaveLength(1);

    const showButton = screen.getByRole('button', { name: 'Show fleet photo preview' });
    expect(showButton.getAttribute('aria-expanded')).toBe('false');
    fireEvent.focus(showButton);

    let hideButton = screen.getByRole('button', { name: 'Hide fleet photo preview' });
    expect(hideButton.getAttribute('aria-expanded')).toBe('true');
    expect(
      screen.getByRole('img', { name: 'Commercial transport vehicles staged at a depot' })
    ).toBeTruthy();

    fireEvent.click(hideButton);
    expect(
      screen.getByRole('button', { name: 'Show fleet photo preview' }).getAttribute('aria-expanded')
    ).toBe('false');

    fireEvent.click(screen.getByRole('button', { name: 'Show fleet photo preview' }));
    hideButton = screen.getByRole('button', { name: 'Hide fleet photo preview' });
    expect(hideButton.getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(hideButton);
    expect(
      screen.getByRole('button', { name: 'Show fleet photo preview' }).getAttribute('aria-expanded')
    ).toBe('false');
  });
});
