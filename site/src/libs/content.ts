import { getCollection, getEntry } from 'astro:content';

export const docsPages = await getCollection('docs');
export const callouts = await getCollection('callouts');
export const automatePages = (await getCollection('automate')).sort((a, b) => a.data.order - b.data.order);

export const aliasedDocsPages = await getCollection('docs', ({ data }) => {
  return data.aliases !== undefined;
});

export function getCalloutByName(name: string) {
  return getEntry('callouts', name);
}
