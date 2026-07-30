import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';

import { CartService } from '../../services/cart.service';
import { Product } from '../../core/auth/models/product';
import { AddToCartComponent } from './addtocart';

describe('AddToCartComponent', () => {

  const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  price: 150,
  image: 'test-product.jpg',
  description: 'A test product description',
  category: 'test-category',
  rating: {
    rate: 4.5,
    count: 20
  }
};

  function renderComponent(product = mockProduct) {
    const mockCartService = { addToCart: jasmine.createSpy('addToCart') };

    return {
      mockCartService,
      render: render(AddToCartComponent, {
        componentInputs: { product },
        providers: [
          { provide: CartService, useValue: mockCartService }
        ]
      })
    };
  }

  it('should create', async () => {
    const { render: renderPromise } = renderComponent();
    await renderPromise;

    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeTruthy();
  });

  it('demonstrates getBy: throws if element is missing', async () => {
    const { render: renderPromise } = renderComponent();
    await renderPromise;

    expect(() => screen.getByRole('button', { name: 'Wrong Label' })).toThrow();
    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeTruthy();
  });

  it('demonstrates findBy: async, waits for element', async () => {
    const { render: renderPromise } = renderComponent();
    await renderPromise;

    const button = await screen.findByRole('button', { name: 'Add to cart' });
    expect(button).toBeTruthy();
  });

  it('demonstrates queryBy: returns null if element is missing', async () => {
    const { render: renderPromise } = renderComponent();
    await renderPromise;

    expect(screen.queryByRole('button', { name: 'Wrong Label' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Add to cart' })).not.toBeNull();
  });

  it('user can click the Add to cart button and it calls cartService.addToCart', async () => {
    const user = userEvent.setup();
    const { mockCartService, render: renderPromise } = renderComponent();
    await renderPromise;

    const button = await screen.findByRole('button', { name: 'Add to cart' });
    await user.click(button);

    expect(mockCartService.addToCart).toHaveBeenCalledTimes(1);
    expect(mockCartService.addToCart).toHaveBeenCalledWith({
      id: String(mockProduct.id),
      name: mockProduct.title,
      price: mockProduct.price,
      image: mockProduct.image
    });
  });

});