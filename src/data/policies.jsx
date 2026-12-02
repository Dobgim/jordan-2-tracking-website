/**
 * Customer policies shown under /policies. Each section is a heading plus
 * paragraphs and/or bullet points. Keep the no-recipient-payment promise
 * consistent across every page.
 */
export const POLICY_UPDATED = '2 December 2026';

export const NEVER_PAY_NOTICE =
  'TheJordans will never ask the receiver of a shipment to pay a fee, deposit or "insurance" to release, clear or deliver a parcel or pet. All applicable charges, including any crate rental deposit, are disclosed to and agreed with the sender before payment, and are paid through our official payment methods.';

export const policies = [
  {
    slug: 'shipping-fees',
    title: 'Shipping Fees and Refund Policy',
    short: 'How shipping charges are disclosed and when eligible deposits are refunded.',
    icon: 'shield',
    intro:
      'We are committed to transparent shipping services and making sure customers understand the charges associated with each shipment.',
    sections: [
      {
        heading: 'Applicable shipping charges',
        body: [
          'Depending on the nature and destination of a shipment, additional services or charges may apply. Any applicable fee will be communicated to the customer individually before payment is requested.',
        ],
        points: [
          'Applicable postage, shipping stamps and required shipment documentation',
          'Shipping insurance selected or required under the applicable shipping agreement',
          'Account setup services, where applicable and agreed',
        ],
      },
      {
        heading: 'Fee disclosure and payment',
        body: [
          'Before payment, customers receive an itemized breakdown showing the purpose and amount of each charge, the payment recipient, and the applicable terms. Charges are paid by the sender through the official payment methods shown on the quote or invoice.',
          'The receiver is never asked to pay TheJordans to release, clear or deliver a shipment. Any government duty or tax is payable directly to the applicable government authority.',
        ],
      },
      {
        heading: 'Refund policy',
        body: [
          'Any payment expressly identified as a refundable deposit will be refunded according to the agreed refund terms. Where the deposit is conditional on successful delivery, the refund will be initiated after delivery is confirmed, within the processing period stated in those terms.',
          'Non-refundable charges, including services already provided and third-party expenses, will be clearly identified before payment.',
        ],
      },
      {
        heading: 'Customer assurance',
        body: [
          'Please retain your payment receipts and shipment references. Our customer service department can clarify charges and provide information about applicable refunds. Transparency, accountability and customer confidence remain our priorities.',
        ],
      },
    ],
  },
  {
    slug: 'pet-transport',
    title: 'Pet Shipping Crate Rental and Refund Policy',
    short: 'Crate requirements, rental deposits and refund terms for pet shipments.',
    icon: 'hand',
    intro:
      'For the safety, comfort and proper transportation of animals, every pet travelling through our shipping service must be accommodated in an appropriate, airline-approved shipping crate.',
    sections: [
      {
        heading: 'Mandatory shipping crate requirement',
        body: [
          'Every pet must have a suitable shipping crate that meets applicable airline and animal transportation requirements. This is necessary for the pet’s safety and compliance throughout transportation.',
        ],
      },
      {
        heading: 'Shipping crate rental',
        body: [
          'TheJordans provides shipping crates through a rental arrangement. The sender must pay the applicable refundable crate rental deposit through an official payment method before transportation can proceed. The crate is provided specifically for the duration of the pet’s transportation. The deposit and its terms will be disclosed before payment; the receiver will not be asked to pay it.',
        ],
      },
      {
        heading: 'Refund policy',
        body: [
          'The crate rental deposit is refundable upon successful delivery of the pet to the designated recipient. Once delivery is confirmed, TheJordans will initiate the refund according to the agreed refund processing terms.',
        ],
      },
      {
        heading: 'Important customer notice',
        points: [
          'Shipping crates are required for all applicable pet shipments.',
          'Crate rental charges and deposit terms will be disclosed before payment.',
          'The rental deposit is refundable under the stated conditions.',
          'Customers will receive confirmation of the applicable payment and refund arrangements.',
        ],
      },
      {
        heading: 'Our commitment',
        body: [
          'Your pet’s safety, comfort and well-being are our priority. Our transportation procedures are designed to ensure that every animal receives appropriate care throughout its journey.',
        ],
      },
    ],
  },
  {
    slug: 'refunds-claims',
    title: 'Refund & Claims Policy',
    short: 'What happens if something goes wrong.',
    icon: 'returnArrow',
    intro:
      'If a shipment is lost, damaged or seriously delayed, we want to put it right quickly. Here is how refunds and claims work.',
    sections: [
      {
        heading: 'Cancellations',
        body: [
          'If you cancel before we collect your shipment, we refund the full amount paid. If you cancel after collection, we refund the charges for any part of the service not yet carried out.',
        ],
      },
      {
        heading: 'Lost or damaged shipments',
        points: [
          'Report visible damage within 7 days of delivery, with photos of the item and packaging',
          'Report a missing shipment within 30 days of the expected delivery date',
          'Keep your receipt and tracking number — we use them to process your claim',
        ],
        body: [
          'Compensation is based on the declared value and any insurance chosen at booking. We will explain the outcome of every claim in writing.',
        ],
      },
      {
        heading: 'How refunds are paid',
        body: [
          'Approved refunds are paid back to the original payment method used by the sender, normally within 14 business days of approval.',
          'You will never be asked to pay a fee in order to receive a refund. Any message asking you to pay first so that money can be "refunded" later is not from TheJordans.',
        ],
      },
      {
        heading: 'How to make a claim',
        body: ['Email or call our support team with your tracking number, a description of the problem and any photos. We acknowledge every claim within 2 business days.'],
      },
    ],
  },
  {
    slug: 'fraud-awareness',
    title: 'Fraud Awareness',
    short: 'How to spot fake messages that use our name.',
    icon: 'lock',
    intro:
      'Criminals sometimes pretend to be delivery companies to trick people into paying. Here is how to recognise a genuine message from TheJordans.',
    sections: [
      {
        heading: 'We will never',
        points: [
          'Ask the receiver of a parcel or pet to pay a fee, deposit or "insurance" to release it',
          'Ask the receiver to pay a refundable deposit that will be "paid back after delivery"',
          'Ask for payment in gift cards, cryptocurrency or to a personal bank account',
          'Threaten that a shipment or animal will be returned, destroyed or held unless you pay quickly',
        ],
      },
      {
        heading: 'Warning signs of a scam',
        points: [
          'You are told a parcel or pet is "stuck" and needs an urgent payment',
          'The message comes from a free email address or an unknown phone number',
          'You are asked to keep the payment secret or to act within hours',
          'The amount keeps growing with new fees after each payment',
        ],
      },
      {
        heading: 'What to do',
        body: [
          'Do not pay. Check your shipment yourself on our Tracking page, and contact us using the phone number or email shown on this website. If you have already paid someone, contact your bank straight away and report it to your local authorities (in the USA: reportfraud.ftc.gov).',
        ],
      },
    ],
  },
];

export const policyBySlug = (slug) => policies.find((p) => p.slug === slug);
