import { defineField, defineType } from "sanity";

export const homePageType = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  fields: [
    defineField({
      name: "internalName",
      title: "Internal Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "heroEyebrow", title: "Hero Eyebrow", type: "string" }),
    defineField({
      name: "heroTitle",
      title: "Hero Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroTitleHighlight",
      title: "Hero Title Highlight",
      type: "string",
    }),
    defineField({ name: "heroSubtitle", title: "Hero Subtitle", type: "text" }),
    defineField({
      name: "heroPrimaryLabel",
      title: "Hero Primary Button Label",
      type: "string",
    }),
    defineField({
      name: "heroPrimaryHref",
      title: "Hero Primary Button Link",
      type: "string",
    }),
    defineField({
      name: "heroSecondaryLabel",
      title: "Hero Secondary Button Label",
      type: "string",
    }),
    defineField({
      name: "heroSecondaryHref",
      title: "Hero Secondary Button Link",
      type: "string",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Image",
      type: "image",
      options: { hotspot: false },
    }),
    defineField({ name: "heroVideo", title: "Hero Video", type: "file" }),
    defineField({ name: "heroVideoUrl", title: "Hero Video URL", type: "url" }),
    defineField({
      name: "locationsSectionTitle",
      title: "Locations Section Title",
      type: "string",
    }),
    defineField({
      name: "locations",
      title: "Locations",
      type: "array",
      of: [{ type: "reference", to: [{ type: "location" }] }],
    }),
    defineField({
      name: "cateringTeaserEyebrow",
      title: "Catering Teaser Eyebrow",
      type: "string",
    }),
    defineField({
      name: "cateringTeaserTitle",
      title: "Catering Teaser Title",
      type: "string",
    }),
    defineField({
      name: "cateringTeaserDescription",
      title: "Catering Teaser Description",
      type: "text",
    }),
    defineField({
      name: "cateringTeaserEventTypes",
      title: "Catering Event Type List",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "cateringTeaserImage",
      title: "Catering Teaser Image",
      type: "image",
      options: { hotspot: false },
    }),
    defineField({ name: "eventFormTitle", title: "Event Form Title", type: "string" }),
    defineField({
      name: "eventFormSubtitle",
      title: "Event Form Subtitle",
      type: "text",
    }),
    defineField({
      name: "eventFormImage",
      title: "Event Form Image",
      type: "image",
      options: { hotspot: false },
    }),
    defineField({
      name: "socialSectionHandle",
      title: "Social Section Handle",
      type: "string",
    }),
    defineField({
      name: "instagramPosts",
      title: "Instagram Posts",
      description:
        "Up to six posts, shown in this order. Drag to reorder. Click Publish to update the website.",
      type: "array",
      validation: (rule) => rule.max(6),
      of: [
        {
          name: "instagramPost",
          title: "Instagram Post",
          type: "object",
          fields: [
            defineField({
              name: "mediaType",
              title: "Type",
              type: "string",
              options: {
                list: [
                  { title: "Photo", value: "photo" },
                  { title: "Video", value: "video" },
                ],
                layout: "radio",
                direction: "horizontal",
              },
              initialValue: "photo",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "image",
              title: "Photo or video cover",
              description:
                "Shown as a tall 4:5 tile, like an Instagram post. Use the crop tool to choose the part to keep in view.",
              type: "image",
              options: { hotspot: true },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "video",
              title: "Video file (optional)",
              description:
                "Plays silently in the tile. Use an MP4 of about 10 seconds and under 5 MB. Leave empty to show the cover with a play button.",
              type: "file",
              options: { accept: "video/mp4" },
              hidden: ({ parent }) => parent?.mediaType !== "video",
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "link",
              title: "Instagram link",
              description: "Link to the post or reel.",
              type: "url",
              validation: (rule) =>
                rule.required().uri({ scheme: ["https"] }),
            }),
          ],
          preview: {
            select: { title: "caption", subtitle: "mediaType", media: "image" },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "internalName",
      subtitle: "heroTitle",
      media: "heroImage",
    },
  },
});
