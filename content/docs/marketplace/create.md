---
title: Creating Add-ons
description: Make a widget, setup, photo pack or quote pack for the Mue new tab page, with or without writing JSON.
order: 2
---

The [create page](https://muetab.com/marketplace/create) makes the file for you. Pick what you want to make, fill in the boxes and send it to us from there. Your draft stays in your browser until you clear it.

| What       | What it is                               | What you need                         |
| ---------- | ---------------------------------------- | ------------------------------------- |
| Widget     | Something new for the page, without code | A website that shares its data        |
| Setup      | A look and a layout                      | A share link from Mue 8               |
| Photo pack | Backgrounds, with credits                | Photos you can use, and their address |
| Quote pack | Quotes, with who said them               | The quotes                            |

## Widgets

Start from an example and change it. The page checks the recipe as you type and shows the widget next to it. [Making widgets](/docs/widgets/introduction) explains every part.

Press **Show live data** once before you submit. It asks the sites in your widget from your browser, and saves an example of their answers for the marketplace page.

You can also share a widget Mue already has, set up your way. Right-click it in Mue, choose **Share this widget** and paste the link.

## Setups

In Mue 8, right-click the page, choose **Share my setup** and paste the link. A setup never holds your name, birthday, notes, todos or location. Things you wrote, such as quick links, are only in it if you ticked them.

Mue 7 can use setups from the marketplace too. It gets the parts it understands.

## Photo packs

- Use photos that are at least 1920 pixels wide.
- Only use photos you took or have permission to share, and credit the photographer.
- Use `https` addresses on a host that lets other sites show its images.

```json
{
  "name": "Beautiful Landscapes",
  "description": "Mountains and coasts from three countries.",
  "type": "photos",
  "version": "1.0.0",
  "author": "Your name",
  "icon_url": "https://example.com/icon.jpg",
  "keywords": ["mountains", "coast"],
  "photos": [
    {
      "photographer": "John Doe",
      "location": "Norwegian Fjords, Norway",
      "url": { "default": "https://example.com/photo1.jpg" }
    }
  ]
}
```

## Quote packs

```json
{
  "name": "Inspirational Quotes",
  "description": "A few words to start the day.",
  "type": "quotes",
  "version": "1.0.0",
  "author": "Your name",
  "language": "en",
  "keywords": ["motivation"],
  "quotes": [
    {
      "author": "Albert Einstein",
      "quote": "Life is like riding a bicycle. To keep your balance, you must keep moving."
    }
  ]
}
```

## Try it before you share it

Download the file, open **Library** in Mue and add it there. Check that it looks right in light and dark.

## Writing the file yourself

Every kind has an [example](https://github.com/mue/marketplace/tree/main/examples) to copy. Then see [submitting](/docs/marketplace/submit).
