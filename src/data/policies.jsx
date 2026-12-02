/**
 * Customer policies shown under /policies.
 */
export const POLICY_UPDATED = '2026';

export const policies = [
  {
    slug: 'shipping-fees',
    anchor: 'shipping-fees-refund',
    navLabel: 'Shipping Fees & Refunds',
    title: 'Shipping Fees and Refund Policy',
    short: 'Clear information about shipping fees and refunds.',
    notice: 'Important Notice to All Customers',
    intro:
      'Our company is committed to providing transparent shipping services and ensuring that customers understand all charges associated with their shipments.',
    sections: [
      {
        heading: 'Additional Services and Charges',
        body: [
          'Depending on the nature and destination of a shipment, certain additional services or charges may apply. These may include:',
        ],
        points: [
          {
            label: 'Shipping Stamps and Documentation',
            text: 'Applicable postage, shipping stamps, and required shipment documentation.',
          },
          {
            label: 'Shipping Insurance',
            text: 'Insurance coverage selected or required under the applicable shipping agreement.',
          },
          { label: 'Account Setup Services' },
        ],
      },
      {
        heading: 'Fee Disclosure and Payment',
        body: [
          'Any applicable fees will be communicated to the customer individually before payment is requested.',
          'Customers will receive an itemized breakdown showing the purpose, amount, payment recipient, and applicable terms of each charge.',
        ],
      },
      {
        heading: 'Refund Policy',
        body: [
          'Any payment expressly identified as a refundable deposit will be refunded according to the agreed refund terms.',
          'Where a refundable deposit is subject to successful delivery, the refund will be initiated following confirmation of delivery, within the stated processing period.',
          'Non-refundable charges, including services already provided and third-party expenses, will be clearly identified before payment.',
        ],
      },
      {
        heading: 'Customer Assurance',
        body: [
          'We encourage all customers to retain their payment receipts and shipment references. Our customer service department is available to clarify any charges and provide information about applicable refunds.',
          'Transparency, accountability, and customer confidence remain our priorities.',
        ],
      },
    ],
  },
  {
    slug: 'pet-transport',
    anchor: 'pet-crate-rental',
    navLabel: 'Pet Crate Rental & Refunds',
    title: 'Pet Shipping Crate Rental and Refund Policy',
    short: 'Crate requirements, rental and refund information for pet shipments.',
    notice: 'Important Notice to All Customers',
    intro:
      'For the safety, comfort, and proper transportation of animals, all pets travelling through our shipping service must be accommodated in an appropriate, airline-approved pet shipping crate.',
    sections: [
      {
        heading: '1. Mandatory Shipping Crate Requirement',
        body: [
          'Every pet must have a suitable shipping crate that meets the applicable airline and animal transportation requirements. This is necessary to ensure the pet’s safety and compliance throughout the transportation process.',
        ],
      },
      {
        heading: '2. Shipping Crate Rental',
        body: [
          'Our company provides shipping crates through a rental arrangement. Customers are required to pay the applicable refundable crate rental deposit before the transportation process can proceed.',
          'The crate is provided specifically for the duration of the pet’s transportation.',
        ],
      },
      {
        heading: '3. Refund Policy',
        body: [
          'The crate rental deposit is refundable upon successful delivery of the pet to the designated recipient.',
          'Once delivery has been confirmed, the company will initiate the refund according to the agreed refund processing terms.',
        ],
      },
      {
        heading: '4. Important Customer Notice',
        points: [
          'Shipping crates are required for all applicable pet shipments.',
          'Crate rental charges and deposit terms will be disclosed before payment.',
          'The rental deposit is refundable under the stated conditions.',
          'Customers will receive confirmation of the applicable payment and refund arrangements.',
        ],
      },
      {
        heading: 'Our Commitment',
        body: [
          'Your pet’s safety, comfort, and well-being are our priority. Our transportation procedures are designed to ensure that every animal receives appropriate care throughout its journey.',
        ],
      },
    ],
  },
];

export const policyBySlug = (slug) => policies.find((policy) => policy.slug === slug);
