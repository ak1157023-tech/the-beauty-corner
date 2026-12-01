import { asyncHandler } from '../middleware/errorHandler.js';
import { getCategoryTree, getHomeCollections, getProducts, getPublicSettings } from '../services/catalogService.js';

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
    sort: req.query.sort,
    page: req.query.page,
    limit: req.query.limit,
  });
  cache(res).json(result);
});

export const publicSettings = asyncHandler(async (req, res) => {
  cache(res).json({ settings: await getPublicSettings() });
});
