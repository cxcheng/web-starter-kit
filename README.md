# Optical NextJS Starter Kit

## Introduction

This is a fork of
[Directus' Next.js-based Simple CMS Template](https://github.com/directus-labs/starters/tree/main/cms/nextjs) for
Optical.

## Prerequisites

Before setting up your web application, ensure the following:

- [**Node.js**](https://nodejs.org/): Follow the version indicated in [`.nvmrc`](../.nvmrc).
- [**pnpm**](https://pnpm.io/)
- **A Content Studio**
  - Local (Eg. `http://localhost:8055`) or
  - Staging (Eg. `https://cms.<tenantId>.staging.optical.gov.sg`)

## Getting Started

1. Ensure that your content studio has the necessary [schema](./templates/optical-starter/src/schema/snapshot.json) to
   support your web application. If the schema has already been created, _you may skip this step_.

To create a web application schema in your content studio, use the
[directus-template-cli](https://github.com/directus-labs/directus-template-cli) tool. The command is provided below.

```
NODE_TLS_REJECT_UNAUTHORIZED=0 npx directus-template-cli@latest apply
```

Apply the template from a [local directory](./templates/optical-starter). To get the path to the local template directory,
right click the `templates/optical-starter` folder and copy the full path to the folder.

2. Running the Web Application for Local Development
3. Copy the [`.env.example`](./.env.example) file from the `/web-application` directory and rename it to `.env`.
4. Update the missing fields in the `.env` file, with the URL of your content studio, for example:

```
NEXT_PUBLIC_DIRECTUS_URL=http://localhost:8055
```

5. Install dependencies using `pnpm install`
6. Start the development server using `pnpm run dev`
7. Visit your web application at [http://localhost:3000](http://localhost:3000)

## Web Development

This section is work-in-progress. We will improve with more feedback.

There are 2 main approaches to web development with the Optical NextJS Starter Kit.

1. Standard NextJS page and components. This is similar to standard NextJS development, except that you will communicate with the CMS to pull dynamic data, or data that can be modified by your content editors.
2. Assemble page using Optical/Directus components. This makes use of the Page setup.
   1. You can create your own Directus content blocks and make them available to be added to page.
   2. Create your own custom-developed [web components](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) and have use them as `Custom` content block.

You are free to determine which approach works best for you.

## Extras

### Generating Types from your Content Studio

This repository includes a [utility](https://www.npmjs.com/package/directus-sdk-typegen) to generate TypeScript types
for your Content Studio schema. To use this, follow the steps below:

1. Ensure your `.env` file is configured as described above.
2. Run the following command. If successful, `src/types/directus-schema.ts` will be generated.
   ```bash
   export NEXT_PUBLIC_DIRECTUS_URL=http://localhost:8055
   export DIRECTUS_PUBLIC_TOKEN=optical
   NODE_TLS_REJECT_UNAUTHORIZED=0 pnpm run generate:types
   ```



