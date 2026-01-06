import type { Block } from 'payload'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  fields: [
    
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      type:'row',
      fields:[
        {
          name: 'maxwidth',
          type:'number',
          label:"Max-Width(px)",
          admin: {
            placeholder: 'e.g. 800',
          },
        },{
name:'borderRadius',
type:'number',
admin: {
  placeholder: 'e.g. 8',
},
        }
      ]
    }
    
  ],
}
