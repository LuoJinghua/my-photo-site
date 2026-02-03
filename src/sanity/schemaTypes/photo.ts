// src/sanity/schemaTypes/photo.ts
export default {
  name: 'photo',
  title: '照片作品',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: '照片标题',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'coverImage',
      title: '封面图',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'location',
      title: '拍摄地点',
      type: 'object',
      fields: [
        { name: 'city', title: '城市', type: 'string' },
        { name: 'placeName', title: '具体地点', type: 'string' },
      ],
    },
    {
      name: 'shotAt',
      title: '拍摄时间',
      type: 'date',
    },
    {
      name: 'equipment',
      title: '器材信息',
      type: 'string',
      description: '例如：相机型号、镜头等',
    },
    {
      name: 'tags',
      title: '题材标签',
      type: 'array',
      of: [
        {
          type: 'string',
          options: {
            list: [
              { title: '街头', value: '街头' },
              { title: '人像', value: '人像' },
              { title: '风景', value: '风景' },
              { title: '建筑', value: '建筑' },
              { title: '静物', value: '静物' },
              { title: '纪实', value: '纪实' },
              { title: '黑白', value: '黑白' },
            ],
          },
        },
      ],
    },
  ],
};
