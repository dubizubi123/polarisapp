import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { SmartCartDrawer } from '../SmartCartDrawer';

const cartItems = [
  {
    id: '1',
    title: 'Product 1',
    price: '$10.00',
    quantity: 1,
    image: 'https://via.placeholder.com/60',
  },
  {
    id: '2',
    title: 'Product 2',
    price: '$20.00',
    quantity: 2,
    image: 'https://via.placeholder.com/60',
  },
];

const upsellItems = [
  {
    id: '3',
    title: 'Upsell Product 1',
    price: '$5.00',
    image: 'https://via.placeholder.com/100',
  },
  {
    id: '4',
    title: 'Upsell Product 2',
    price: '$7.00',
    image: 'https://via.placeholder.com/100',
  },
];

describe('SmartCartDrawer', () => {
  it('renders without crashing', () => {
    render(
      <SmartCartDrawer
        open
        onClose={() => {}}
        cartItems={cartItems}
        upsellItems={upsellItems}
        subtotal="$30.00"
        shipping="$5.00"
        discount="-$2.00"
      />
    );
  });

  it('renders the correct title', () => {
    render(
      <SmartCartDrawer
        open
        onClose={() => {}}
        cartItems={cartItems}
        upsellItems={upsellItems}
        subtotal="$30.00"
        shipping="$5.00"
        discount="-$2.00"
      />
    );
    expect(screen.getByText('Your Cart')).toBeInTheDocument();
  });

  it('renders the correct number of cart items', () => {
    render(
      <SmartCartDrawer
        open
        onClose={() => {}}
        cartItems={cartItems}
        upsellItems={upsellItems}
        subtotal="$30.00"
        shipping="$5.00"
        discount="-$2.00"
      />
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(cartItems.length);
  });

  it('renders the correct number of upsell items', () => {
    render(
      <SmartCartDrawer
        open
        onClose={() => {}}
        cartItems={cartItems}
        upsellItems={upsellItems}
        subtotal="$30.00"
        shipping="$5.00"
        discount="-$2.00"
      />
    );
    expect(screen.getAllByText('Add')).toHaveLength(upsellItems.length);
  });

  it('renders the correct subtotal, shipping, and discount', () => {
    render(
      <SmartCartDrawer
        open
        onClose={() => {}}
        cartItems={cartItems}
        upsellItems={upsellItems}
        subtotal="$30.00"
        shipping="$5.00"
        discount="-$2.00"
      />
    );
    expect(screen.getByText('Subtotal')).toBeInTheDocument();
    expect(screen.getByText('$30.00')).toBeInTheDocument();
    expect(screen.getByText('Shipping')).toBeInTheDocument();
    expect(screen.getByText('$5.00')).toBeInTheDocument();
    expect(screen.getByText('Discount')).toBeInTheDocument();
    expect(screen.getByText('-$2.00')).toBeInTheDocument();
  });

  it('renders the correct checkboxes', () => {
    render(
      <SmartCartDrawer
        open
        onClose={() => {}}
        cartItems={cartItems}
        upsellItems={upsellItems}
        subtotal="$30.00"
        shipping="$5.00"
        discount="-$2.00"
      />
    );
    expect(
      screen.getByLabelText('Add Order Protection for $4.99')
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Gift Wrap for $5.00')).toBeInTheDocument();
  });

  it('calls the onClose callback when the "Continue Shopping" button is clicked', () => {
    const onClose = jest.fn();
    render(
      <SmartCartDrawer
        open
        onClose={onClose}
        cartItems={cartItems}
        upsellItems={upsellItems}
        subtotal="$30.00"
        shipping="$5.00"
        discount="-$2.00"
      />
    );
    fireEvent.click(screen.getByText('Continue Shopping'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
