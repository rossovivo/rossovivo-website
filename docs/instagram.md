# Instagram posts on the homepage

Posts are managed by hand in Sanity Studio (`/studio`), so nothing depends on
Instagram's expiring image links.

## Updating posts

1. Open Home Page in the Studio and scroll to **Instagram Posts**.
2. Add up to six posts: type, photo or video cover, caption and Instagram link.
3. For a video, optionally upload a short MP4 to play silently in the tile.
   Without one, the cover shows a play button that opens the reel.
4. Drag to reorder, then click **Publish**. The site updates within about five minutes.

With no posts, the section shows only the handle and the follow button.

## Files

- `studio/schemaTypes/homePage.ts`: `instagramPosts` field
- `lib/cms.ts`: loads the posts with the homepage content
- `components/home/SocialProof.tsx`: homepage section
