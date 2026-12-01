import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import { getCategoryTree, getHomeCollections, getProductBySlug, getProducts, getPublicSettings } from '../services/catalogService.js';

const cache = (res) => res.set('Cache-Control', 'public, max-age=60');

export const categories = asyncHandler(async (req, res) => {
  cache(res).json({ categories: await getCategoryTree() });
});

export const home = asyncHandler(async (req, res) => {
  cache(res).json(await getHomeCollections());
});

export const productList = asyncHandler(async (req, res) => {
  const result = await getProducts({
    query: req.query.q,
    category: req.query.category,
    department: req.query.department,
    subcategory: req.query.subcategory,
    collection: req.query.collection,
    sort: req.query.sort,
    page: req.query.page,
    limit: req.query.limit,
  });
  cache(res).json(result);
});

export const productDetails = asyncHandler(async (req, res) => {
  const product = await getProductBySlug(req.params.slug);
  if (!product) throw new HttpError(404, 'PRODUCT_NOT_FOUND', 'This product is not available.');
  cache(res).json({ product });
});

export const publicSettings = asyncHandler(async (req, res) => {
  cache(res).json({ settings: await getPublicSettings() });
});
