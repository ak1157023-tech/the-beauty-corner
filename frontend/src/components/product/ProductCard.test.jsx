import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductCard from './ProductCard.jsx';

const base = {
  id: 1,
  slug: 'linen-blend-shirt',
  name: 'Linen Blend Shirt',
  departmentName: 'Men',
  subcategoryName: 'Shirts',
  regularPrice: 299000,
  salePrice: null,
  isNewArrival: false,
  inStock: true,
  images: [],
  colors: [{ name: 'White', hex: '#F5F2EB' }],
};

const renderCard = (overrides) =>
  render(
    <MemoryRouter>
      <ProductCard product={{ ...base, ...overrides }} />
    </MemoryRouter>,
  );

describe('ProductCard', () => {
  it('links to the product page and shows the price', () => {
    renderCard();
    expect(screen.getByRole('link', { name: 'Linen Blend Shirt' })).toHaveAttribute('href', '/product/linen-blend-shirt');
    expect(screen.getByText('৳2,990')).toBeInTheDocument();
  });

  it('shows the sale price, the old price and the discount', () => {
    renderCard({ salePrice: 249000 });
    expect(screen.getByText('৳2,490')).toBeInTheDocument();
    expect(screen.getByText('৳2,990')).toBeInTheDocument();
    expect(screen.getByText('-17%')).toBeInTheDocument();
  });

  it('marks sold out products', () => {
    renderCard({ inStock: false });
    expect(screen.getByText('Sold out')).toBeInTheDocument();
  });
});
