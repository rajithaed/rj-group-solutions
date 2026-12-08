# RJ Group Solutions

The R & J Group website uses TanStack Start, React, and Vite. GitHub is the source repository.

Homepage photograph by [Compagnons on Unsplash](https://unsplash.com/photos/Im_cQ6hQo10), used under the [Unsplash License](https://unsplash.com/license).

## Development

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
npm test
npm run build
```

## Production

GitHub Actions tests the site and builds prerendered pages, then publishes only dist/client to GitHub Pages. In the repository's Pages settings, select GitHub Actions as the publishing source.

Wix manages DNS for rjgroupltd.co.uk. Set www.rjgroupltd.co.uk as the custom domain in GitHub Pages and point Wix's www CNAME record to rajithaed.github.io. Preserve existing mail records.
