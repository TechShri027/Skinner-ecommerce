import { Block } from 'payload'

export const ShowcaseBlock: Block = {
  slug: 'showcaseBlock',
  fields: [
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'cards',
      type: 'array',
      label: 'Featured Products',
      minRows: 1,
      maxRows: 3,
      fields: [
        {
          name: 'product',
          type: 'relationship',
          relationTo: 'products',
          required: true,
        },
        {
          name: 'imageOverride',
          type: 'upload',
          relationTo: 'media',
          label: 'Card Image Override',
          admin: {
            description: 'Optional: Override the default product image for this card.',
          },
        },
      ],
      admin: {
        description: 'Select products and optionally override their hero card images directly within this block.',
      },
    },
    {
      name: 'overlayOpacity',
      type: 'number',
      defaultValue: 30,
      admin: {
        description: 'Darken the background image (0-100)',
      },
    },
  ],
}