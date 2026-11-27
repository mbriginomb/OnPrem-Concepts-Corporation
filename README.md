# Onprem Concepts Corporation website

Three-page Next.js website for Onprem Concepts Corporation.

## Pages

- Home (`/`)
- About (`/about`)
- Location (`/location`)

Online order links open the NegosyoNow site. The address and business information follow `site-brief.md`.

## Updating the website

After the project is connected to GitHub and Vercel, each saved change to the GitHub repository's production branch is automatically published by Vercel. To make a simple text change, open the file in GitHub, choose the pencil icon, edit the words, then choose **Commit changes**. Vercel will build and publish the update automatically. The Home text is in `app/page.tsx`; About is in `app/about/page.tsx`; Location is in `app/location/page.tsx`.
