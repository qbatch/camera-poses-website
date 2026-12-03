const appStoreId = '6842416504';
// Set to true once the listing is public. This switches on the download buttons and Safari's app banner.
const appStoreLive = false;

export const site = {
  name: 'Posenote',
  tagline: 'Guided photos, kept private on your iPhone.',
  description:
    'Posenote is an iPhone camera app with a built-in pose catalog, a see-through reference overlay and on-device guidance. No account needed.',
  platform: 'iPhone · iOS 17 or later',
  appStoreId: appStoreLive ? appStoreId : '',
  appStoreUrl: appStoreLive ? `https://apps.apple.com/app/id${appStoreId}` : '',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/support', label: 'Support' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
];
