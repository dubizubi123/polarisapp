import React, { useState } from 'react';
import { Modal } from '../Modal';
import { LegacyCard } from '../LegacyCard';
import { TextField } from '../TextField';
import { DescriptionList } from '../DescriptionList';
import { Checkbox } from '../Checkbox';
import { Button } from '../Button';
import { Box } from '../Box';
import { InlineStack } from '../InlineStack';
import { Text } from '../Text';
import { BlockStack } from '../BlockStack';
import { Image } from '../Image';
import { Scrollable } from '../Scrollable';

interface CartItem {
  id: string;
  title: string;
  price: string;
  quantity: number;
  image: string;
}

interface UpsellItem {
  id: string;
  title: string;
  price: string;
  image: string;
}

interface SmartCartDrawerProps {
  open: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  upsellItems: UpsellItem[];
  subtotal: string;
  shipping: string;
  discount: string;
}

export function SmartCartDrawer({
  open,
  onClose,
  cartItems,
  upsellItems,
  subtotal,
  shipping,
  discount,
}: SmartCartDrawerProps) {
  const [orderProtection, setOrderProtection] = useState(false);
  const [giftWrap, setGiftWrap] = useState(false);

  return (
    <Modal open={open} onClose={onClose} title="Your Cart">
      <Modal.Section>
        <BlockStack gap="400">
          {cartItems.map((item) => (
            <InlineStack key={item.id} gap="400" blockAlign="center">
              <Image
                source={item.image}
                alt={item.title}
                width={60}
                height={60}
              />
              <BlockStack>
                <Text as="p">{item.title}</Text>
                <Text as="p">{item.price}</Text>
              </BlockStack>
              <TextField
                type="number"
                value={item.quantity.toString()}
                onChange={() => {}}
                autoComplete="off"
              />
            </InlineStack>
          ))}
        </BlockStack>
      </Modal.Section>

      <Modal.Section>
        <LegacyCard>
          <LegacyCard.Header>
            <Text as="h2" variant="headingMd">
              You might also like...
            </Text>
          </LegacyCard.Header>
          <Scrollable style={{ maxHeight: '200px' }} shadow horizontal>
            <Box padding="400">
              <InlineStack gap="400">
                {upsellItems.map((item) => (
                  <BlockStack key={item.id} gap="200" inlineAlign="center">
                    <Image
                      source={item.image}
                      alt={item.title}
                      width={100}
                      height={100}
                    />
                    <Text as="p">{item.title}</Text>
                    <Text as="p">{item.price}</Text>
                    <Button size="slim" primary>
                      Add
                    </Button>
                  </BlockStack>
                ))}
              </InlineStack>
            </Box>
          </Scrollable>
        </LegacyCard>
      </Modal.Section>

      <Modal.Section>
        <BlockStack gap="400">
          <DescriptionList
            items={[
              { term: 'Subtotal', description: subtotal },
              { term: 'Shipping', description: shipping },
              { term: 'Discount', description: discount },
            ]}
          />
          <Checkbox
            label="Add Order Protection for $4.99"
            checked={orderProtection}
            onChange={(newChecked) => setOrderProtection(newChecked)}
          />
          <Checkbox
            label="Gift Wrap for $5.00"
            checked={giftWrap}
            onChange={(newChecked) => setGiftWrap(newChecked)}
          />
        </BlockStack>
      </Modal.Section>

      <Modal.Section>
        <InlineStack gap="400" align="end">
          <Button onClick={onClose} plain>
            Continue Shopping
          </Button>
          <Button primary>Proceed to Checkout</Button>
        </InlineStack>
      </Modal.Section>
    </Modal>
  );
}
