# VitePress 1.6.4 documentation site with Pages CMS

Three Markdown guides, local images and a generated sidebar, ready to edit in [Pages CMS](https://app.pagescms.org/). The content and configuration live in your GitHub repository.

## Start a project

1. [Use this template](https://github.com/pagescms/vitepress-docs-template/generate) to create a GitHub repository.
2. Open [Pages CMS](https://app.pagescms.org/), sign in with GitHub and grant the GitHub App access to the new repository.
3. Choose the repository and open **Guides**. Edit **Walk the coast** and save. Check the commit in `docs/guide/`.

## Run locally

Use Node.js 24.22.2 or a newer 24.x release and npm. Clone your repository and run these commands from its root.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/). Pull the latest commit after saving in Pages CMS.

## Edit content

- [`.pages.yml`](.pages.yml) defines the editor fields and upload locations.
- [`docs/guide/`](docs/guide/) contains the editable guides.
- [`docs/public/images/`](docs/public/images/) stores images. Use the media library to upload a file and insert its public URL in the Markdown body.

Set **Title** once. The build uses it for the page heading, sidebar and homepage. Start sections at `##`. The filename sets the URL. Use Markdown source to keep custom containers intact.

## Build and deploy

Run `npm run build` and publish the contents of `docs/.vitepress/dist/` at your domain root. Configure your host to build from your publishing branch after each push. Pages CMS commits the files to GitHub. Your host runs the build and deploys the result.

[VitePress setup guide](https://pagescms.org/docs/integrations/vitepress/) · [Pages CMS configuration](https://pagescms.org/docs/configuration/) · [MIT license](LICENSE)
