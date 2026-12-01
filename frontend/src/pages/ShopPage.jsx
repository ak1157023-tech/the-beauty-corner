import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import ProductCard from '../components/product/ProductCard.jsx';
import StateMessage from '../components/ui/StateMessage.jsx';
import { useCategories, useStoreSettings } from '../hooks/useCatalog.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { apiGet } from '../services/api.js';
import './ShopPage.css';

export default function ShopPage({ title = 'Shop all', categorySlug = '', departmentSlug = '', collection = '' }) {
  const { sub = '' } = useParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(categorySlug);
  useEffect(() => { setCategory(categorySlug); setPage(1); }, [categorySlug, departmentSlug, sub, collection]);
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const { categories } = useCategories();
  const { settings } = useStoreSettings();
  const params = new URLSearchParams({ q: search, category, department: departmentSlug, subcategory: sub, collection, sort, page: String(page), limit: '24' });
  const catalog = useQuery({
    queryKey: ['products', search, category, departmentSlug, sub, collection, sort, page],
    queryFn: () => apiGet('/catalog/products?' + params.toString()),
    placeholderData: (previousData) => previousData,
  });

  useDocumentMeta({
    title: 'Shop',
    description: 'Shop fashion, beauty, cosmetics and jewellery at The Beauty Corner.',
  });

  const products = catalog.data?.products ?? [];
  const pagination = catalog.data?.pagination;
  const subcategoryName = categories.flatMap((item) => item.children ?? []).find((item) => item.slug === sub)?.name;
  const heading = subcategoryName ? title + ' / ' + subcategoryName : title;
  const allCategories = categories.flatMap((item) => [
    { slug: item.slug, name: item.name },
    ...(item.children ?? []).map((child) => ({ slug: child.slug, name: '— ' + child.name })),
  ]);

  return (
    <section className="shop-page section">
      <div className="container">
        <header className="shop-heading">
          <p className="shop-eyebrow">THE BEAUTY CORNER</p>
          <h1>{heading}</h1>
          <p>Thoughtfully selected fashion, beauty and jewellery.</p>
        </header>

        <div className="shop-toolbar">
          <label className="shop-search">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              value={search}
              onChange={(event) => { setSearch(event.target.value); setPage(1); }}
              placeholder="Search products"
            />
          </label>
          <label className="shop-filter">
            <span className="sr-only">Filter by category</span>
            <select disabled={Boolean(sub)} value={sub || category} onChange={(event) => { setCategory(event.target.value); setPage(1); }}>
              <option value="">All categories</option>
              {allCategories.map((item) => <option value={item.slug} key={item.slug}>{item.name}</option>)}
            </select>
          </label>
          <label className="shop-filter">
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }}>
              <option value="newest">Newest</option>
              <option value="popular">Most popular</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>

        <div className="shop-results-line">
          <span>{pagination ? pagination.total + ' products' : 'Browse our collection'}</span>
          {catalog.isFetching && <span>Updating…</span>}
        </div>

        {catalog.isLoading && (
          <div className="shop-grid" aria-busy="true">
            {Array.from({ length: 8 }, (_, index) => <div className="shop-skeleton" key={index} />)}
          </div>
        )}
        {catalog.isError && !catalog.isLoading && (
          <StateMessage
            title="We could not load the products"
            message={catalog.error?.message || 'Please try again in a moment.'}
            actionLabel="Try again"
            onAction={() => catalog.refetch()}
          />
        )}
        {!catalog.isLoading && !catalog.isError && products.length === 0 && (
          <StateMessage
            title="No products found"
            message="Try a different search or category. New products will appear here as they are added."
          />
        )}
        {!catalog.isLoading && !catalog.isError && products.length > 0 && (
          <div className="shop-grid">
            {products.map((product) => <ProductCard key={product.id} product={product} symbol={settings.currency.symbol} />)}
          </div>
        )}

        {pagination?.pages > 1 && (
          <nav className="shop-pagination" aria-label="Product pages">
            <button type="button" disabled={page <= 1 || catalog.isFetching} onClick={() => setPage((value) => value - 1)}>Previous</button>
            <span>Page {pagination.page} of {pagination.pages}</span>
            <button type="button" disabled={page >= pagination.pages || catalog.isFetching} onClick={() => setPage((value) => value + 1)}>Next</button>
          </nav>
        )}
      </div>
    </section>
  );
}
