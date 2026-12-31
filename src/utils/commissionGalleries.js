import meta from '../data/commissionsMeta.json';

const allImages = import.meta.glob(
  '../assets/commissions/*/*.{png,jpg,jpeg,webp,gif}',
  { eager: true, import: 'default' }
);

const allowedFolders = new Set(
  meta.map((item) => item.galleryFolder).filter(Boolean)
);

export const galleriesByFolder = Object.entries(allImages)
  .sort(([a], [b]) => a.localeCompare(b))
  .reduce((acc, [path, url]) => {
    const folder = path.split('/').at(-2);
    if (!allowedFolders.has(folder)) return acc;

    (acc[folder] ??= []).push(url);
    return acc;
  }, {});