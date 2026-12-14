import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';
import { schemaTypes } from './src/sanity/schemas';

export default defineConfig({
  name: 'portfolio',
  title: 'Ghoniyyu Maulidi Portfolio',
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID,
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
  plugins: [
    structureTool({
      // Drag items up and down in these lists to change their order on the website.
      structure: (S, context) =>
        S.list()
          .title('Content')
          .items([
            orderableDocumentListDeskItem({ type: 'caseStudy', title: 'Case Studies', S, context }),
            orderableDocumentListDeskItem({ type: 'work', title: 'Works', S, context }),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
