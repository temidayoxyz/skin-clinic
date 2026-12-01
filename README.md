# Skin Clinic

An open-source Shopify Online Store 2.0 theme for skincare and beauty brands. It includes editable homepage merchandising, collection filters, product galleries and variants, a shopping bag, search, a journal, and customer support templates.

[Skin Clinic storefront preview](https://skin-clinic-free.myshopify.com/) · Visitor password `12345`

**[Download the Shopify theme ZIP](https://github.com/temidayoxyz/skin-clinic/releases/latest/download/skin-clinic-shopify-theme.zip)** · [Release notes](https://github.com/temidayoxyz/skin-clinic/releases/latest)

**[Download the sample catalog](https://github.com/temidayoxyz/skin-clinic/releases/latest/download/skin-clinic-sample-catalog.zip)** · [Catalog import guide](demo/README.md)

## Install on Shopify

1. Download the theme ZIP above.
2. In **Shopify Admin → Online Store → Themes**, choose **Import theme → Upload zip file**. Upload the ZIP as downloaded.
3. Open the theme editor. Select your logo, menus, collections, featured products, and journal. The bundled editorial images can be replaced in the editor.
4. Create or connect your About, Contact, and FAQ pages and configure store policies, checkout, and customer accounts in Shopify Admin. Preview the theme, then publish when ready.

Products, collections, articles, menus, and pages are managed in Shopify. The ZIP supplies the templates and bundled imagery. Review the default page links and connect them to your content during setup. The checkout handoff uses Shopify’s hosted checkout. Customer account templates apply to legacy accounts.

The optional sample catalog comes with 10 skincare products, 10 images, and a Shopify product CSV. Install the theme ZIP under **Online Store → Themes** and import the catalog CSV under **Products → Import**.

## Screenshots

Captured from the theme templates with sample skincare products and content.

![Skin Clinic campaign hero](docs/screenshots/hero.jpg)

| Full pages | Desktop and mobile |
| --- | --- |
| [Homepage](docs/screenshots/homepage.jpg) | [Mobile homepage](docs/screenshots/homepage-mobile.jpg) |
| [Collection](docs/screenshots/collection.jpg) | [Product detail](docs/screenshots/product.jpg) |
| [About](docs/screenshots/about.jpg) | [FAQ](docs/screenshots/faq.jpg) |

| Editorial sections | |
| --- | --- |
| [Campaign hero](docs/screenshots/hero.jpg) | [Image with text](docs/screenshots/image-and-text.jpg) |
| [Square gallery](docs/screenshots/gallery.jpg) | [Newsletter](docs/screenshots/newsletter.jpg) |
| [Featured journal](docs/screenshots/journal-featured.jpg) | |

## Development

Run `shopify theme check` from the repository root. With Shopify CLI access to a development store, run `shopify theme dev --store your-store.myshopify.com` to preview with that store’s catalog.

## License and credits

Theme source is available under the [MIT License](LICENSE). The design reference is [The Layout Lab’s Skin Clinic Figma Community file](https://www.figma.com/community/file/1536072493129281824/e-commerce-shopify-figma-template-37-pages-mobile). This Shopify implementation adapts that reference with native sections, responsive layouts, and original bundled skincare imagery. Shopify and third-party brand marks belong to their respective owners.

The three Figma preview packshots in the optional sample catalog are credited under [CC BY 4.0](demo/ATTRIBUTION.md).
