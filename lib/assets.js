// One place to resolve public files, so the site can also be hosted under a sub-path.
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (path) => `${base}${path}`;
