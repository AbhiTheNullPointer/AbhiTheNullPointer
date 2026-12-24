import { getCollection, type CollectionEntry } from 'astro:content';

export type App = CollectionEntry<'apps'>;
export type LegalDoc = 'privacy-policy' | 'terms';
export type LegalText = CollectionEntry<'appLegal'> | CollectionEntry<'siteLegal'>;

const byOrder = <T extends { data: { order: number; name: string } }>(a: T, b: T) =>
  a.data.order - b.data.order || a.data.name.localeCompare(b.data.name);

/** Every app, retired ones too: their pages stay online. Stops the build if a legal text is missing. */
export async function getAllApps(): Promise<App[]> {
  const apps = await getCollection('apps');
  const texts = new Set((await getCollection('appLegal')).map((text) => text.id));

  for (const app of apps) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(app.id)) {
      throw new Error(`App folder "${app.id}": use only small letters, digits and "-".`);
    }
    for (const doc of ['privacy-policy', 'terms']) {
      if (!texts.has(`${app.id}/${doc}.en`)) {
        throw new Error(`App "${app.id}" has no ${doc}.en.md. Every app needs its own English privacy policy and terms.`);
      }
    }
  }
  return apps.sort(byOrder);
}

/** The apps shown in lists. */
export async function getListedApps() {
  return (await getAllApps()).filter((app) => app.data.status !== 'retired');
}

/** A legal text of an app in every language it exists in, English first. */
export async function getAppLegal(appId: string, doc: LegalDoc) {
  const texts = await getCollection('appLegal', (text) => text.id.startsWith(`${appId}/${doc}.`));
  return texts.sort((a, b) => a.data.lang.localeCompare(b.data.lang));
}

export async function getWebsites() {
  return (await getCollection('websites', (item) => !item.data.hidden)).sort(byOrder);
}

export async function getProjects() {
  return (await getCollection('projects')).sort(byOrder);
}

/** The store page of an app, once it is released. */
export const playLink = ({ data }: App) => (data.status === 'released' ? data.play : undefined);

export const statusText = {
  'coming-soon': 'Coming soon on Google Play',
  released: 'Available',
  retired: 'No longer available',
};

export const sourceText = { open: 'Open source', closed: 'Closed source' };
