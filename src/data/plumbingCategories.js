/**
 * Structured plumbing data containing 5 categories in order:
 * 1. Plumbing Pipes and Fittings (Pipes Series: Grey Pipes, White Pipes, Orange Pipes)
 * 2. MAF Series (10 items)
 * 3. Bathroom fitings (10 items)
 * 4. Joint Plus Series (10 items)
 * 5. Other Accessories (10 items)
 *
 * How to add your images & product names:
 * - For category cover slideshows, replace the 3 `null` values in `cardImages` with image paths, e.g.:
 *   cardImages: ['/images/cat-1.jpg', '/images/cat-2.jpg', '/images/cat-3.jpg']
 * - For individual products, replace `name` and `image: null` with your real product name and image path, e.g.:
 *   { id: 'maf-series-item-1', name: 'MAF Elbow 20mm', image: '/images/maf-elbow.jpg' }
 */

export const plumbingCategories = [
  {
    id: 'plumbing-pipes-fittings',
    name: 'Plumbing Pipes and Fittings',
    order: 1,
    image: null,
    cardImages: ['/images/greypipe.jpeg', '/images/greypipe1.jpeg', '/images/whitepipe.jpeg', '/images/orangepipe.jpeg'],
    shortDescription: 'Certified CPVC, UPVC, and SWR piping systems with matching elbows, tees, couplers, and heavy-duty connectors.',
    layout: 'pipes-series',
    products: [
      {
        id: 'grey-pipes',
        name: 'Grey Pipes',
        images: ['/images/greypipe.jpeg', '/images/greypipe1.jpeg'],
        description: 'greypipes are pipes that are grey in color and are round in shape and are used in plumbing works',
      },
      {
        id: 'white-pipes',
        name: 'White Pipes',
        images: ['/images/whitepipe.jpeg'],
        description: 'whitepipes are pipes that are white in color and are round in shape and are used in plumbing works',
      },
      {
        id: 'orange-pipes',
        name: 'Orange Pipes',
        images: ['/images/orangepipe.jpeg'],
        description: 'orangepipes are pipes that are orange in color and are round in shape and are used in plumbing works',
      },
    ],
  },
  {
    id: 'maf-series',
    name: 'MAF Series',
    order: 2,
    image: null,
    cardImages: ['/images/MAF6.jpeg', '/images/MAF2.jpeg', '/images/MAF5.jpeg'],
    shortDescription: 'High-precision MAF series core assemblies, specialized couplers, and industrial-grade plumbing adaptors.',
    products: [
      { id: 'maf-series-item-1', name: 'Item 1', image: '/images/MAF1.jpeg' },
      { id: 'maf-series-item-2', name: 'Item 2', image: '/images/MAF2.jpeg' },
      { id: 'maf-series-item-3', name: 'Item 3', image: '/images/MAF3.jpeg' },
      { id: 'maf-series-item-4', name: 'Item 4', image: '/images/MAF4.jpeg' },
      { id: 'maf-series-item-5', name: 'Item 5', image: '/images/MAF5.jpeg' },
      { id: 'maf-series-item-6', name: 'Item 6', image: '/images/MAF6.jpeg' },
      { id: 'maf-series-item-7', name: 'Item 7', image: '/images/MAF7.jpeg' },
      { id: 'maf-series-item-8', name: 'Item 8', image: '/images/MAF8.jpeg' },
      { id: 'maf-series-item-9', name: 'Item 9', image: '/images/MAF9.jpeg' },
    ],
  },
  {
    id: 'Bathroom fitings',
    name: 'Bathroom fitings',
    order: 3,
    image: null,
    cardImages: ['/images/BA1.jpeg', '/images/BA2.jpeg', '/images/BA3.jpeg'],
    shortDescription: 'Complete range of bathroom fittings, sealing gaskets, retention flanges, and technical support fittings.',
    products: [
      { id: 'bathroom-fittings-item-1', name: 'Item 1', image: '/images/BA1.jpeg' },
      { id: 'bathroom-fittings-item-2', name: 'Item 2', image: '/images/BA2.jpeg' },
      { id: 'bathroom-fittings-item-3', name: 'Item 3', image: '/images/BA3.jpeg' },
      { id: 'bathroom-fittings-item-4', name: 'Item 4', image: '/images/BA4.jpeg' },
      { id: 'bathroom-fittings-item-5', name: 'Item 5', image: '/images/BA5.jpeg' },
      { id: 'bathroom-fittings-item-6', name: 'Item 6', image: '/images/BA6.jpeg' },
      { id: 'bathroom-fittings-item-7', name: 'Item 7', image: '/images/BA7.jpeg' },
    ],
  },
  {
    id: 'joint-plus-series',
    name: 'Joint Plus Series',
    order: 4,
    image: null,
    cardImages: [null, null, null],
    shortDescription: 'Advanced Joint Plus leak-proof jointing assemblies, modular push-fit pipe connectors, and expansion couplings.',
    products: [
      { id: 'joint-plus-series-item-1', name: 'Item 1', image: null },
      { id: 'joint-plus-series-item-2', name: 'Item 2', image: null },
      { id: 'joint-plus-series-item-3', name: 'Item 3', image: null },
      { id: 'joint-plus-series-item-4', name: 'Item 4', image: null },
      { id: 'joint-plus-series-item-5', name: 'Item 5', image: null },
      { id: 'joint-plus-series-item-6', name: 'Item 6', image: null },
      { id: 'joint-plus-series-item-7', name: 'Item 7', image: null },
      { id: 'joint-plus-series-item-8', name: 'Item 8', image: null },
      { id: 'joint-plus-series-item-9', name: 'Item 9', image: null },
      { id: 'joint-plus-series-item-10', name: 'Item 10', image: null },
    ],
  },
  {
    id: 'other-accessories',
    name: 'Other Accessories',
    order: 5,
    image: null,
    cardImages: ['/images/oa1.jpeg', '/images/oa2.jpeg', '/images/oa3.jpeg'],
    shortDescription: 'Brass ball valves, anti-cockroach floor drains, Teflon thread seal tapes, tank float valves, and essential hardware.',
    products: [
      { id: 'other-acc-item-1', name: 'Item 1', image: '/images/oa1.jpeg' },
      { id: 'other-acc-item-2', name: 'Item 2', image: '/images/oa2.jpeg' },
      { id: 'other-acc-item-3', name: 'Item 3', image: '/images/oa3.jpeg' },
      { id: 'other-acc-item-4', name: 'Item 4', image: '/images/oa4.jpeg' },
      { id: 'other-acc-item-5', name: 'Item 5', image: '/images/oa5.jpeg' },
      { id: 'other-acc-item-6', name: 'Item 6', image: '/images/oa6.jpeg' },
      { id: 'other-acc-item-7', name: 'Item 7', image: '/images/oa7.jpeg' },
    ],
  },
];
