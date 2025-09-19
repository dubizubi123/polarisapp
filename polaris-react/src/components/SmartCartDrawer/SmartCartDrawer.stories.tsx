import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SmartCartDrawer } from './SmartCartDrawer';
import { Button } from '../Button';

const meta: Meta<typeof SmartCartDrawer> = {
  component: SmartCartDrawer,
  title: 'Components/SmartCartDrawer',
};

export default meta;
type Story = StoryObj<typeof SmartCartDrawer>;

const mockCartItems = [
  {
    id: '1',
    title: 'Product 1',
    price: '$20.00',
    quantity: 1,
    image: 'https://via.placeholder.com/60',
  },
  {
    id: '2',
    title: 'Product 2',
    price: '$30.00',
    quantity: 2,
    image: 'https://via.placeholder.com/60',
  },
];

const mockUpsellItems = [
  {
    id: '3',
    title: 'Upsell Product 1',
    price: '$10.00',
    image: 'https://via.placeholder.com/100',
  },
  {
    id: '4',
    title: 'Upsell Product 2',
    price: '$15.00',
    image: 'https://via.placeholder.com/100',
  },
  {
    id: '5',
    title: 'Upsell Product 3',
    price: '$12.00',
    image: 'https://via.placeholder.com/100',
  },
];

export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Cart</Button>
        <SmartCartDrawer
          {...args}
          open={open}
          onClose={() => setOpen(false)}
        />
      </>
    );
  },
  args: {
    cartItems: mockCartItems,
    upsellItems: mockUpsellItems,
    subtotal: '$50.00',
    shipping: '$5.00',
    discount: '$0.00',
  },
};
