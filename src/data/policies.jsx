/**
 * Customer policies shown under /policies. Each section is a heading plus
 * paragraphs and/or bullet points. Keep the "never ask recipients to pay"
 * promise consistent across every page.
 */
export const POLICY_UPDATED = '2 December 2026';

export const NEVER_PAY_NOTICE =
  'TheJordans will never ask the receiver of a shipment to pay a fee, deposit or "insurance" to release, clear or deliver a parcel or pet. All charges are agreed with and paid by the sender at booking.';

export const policies = [
  {
    slug: 'shipping-fees',
    title: 'Shipping & Fees Policy',
    short: 'What you pay, when you pay it, and who pays.',
    icon: 'shield',
    intro:
      'We believe every customer should know the full cost of a shipment before it leaves our hands. This policy explains how our charges work.',
    sections: [
      {
        heading: 'All charges are quoted up front',
        body: [
          'Before you book, we give you a written, itemised quote. It shows each charge, what it is for and the total amount due.',
        ],
        points: [
          'Shipping and handling for the chosen service (air, sea or road)',
          'Postage, labels and required shipping documents',
          'Optional shipment insurance, if you choose to add it',
          'Packaging or crating, if you ask us to provide it',
          'Customs duties or taxes, where they can be estimated in advance',
        ],
      },
      {
        heading: 'Who pays',
        body: [
          'All charges are paid by the sender (the person or business booking the shipment) at the time of booking, through our official payment methods. You receive a receipt and a tracking number once payment is complete.',
          'The receiver of a shipment is never asked by TheJordans to pay anything to have it released or delivered. The only exception is import duty or tax charged by a government customs authority, which is paid directly to that authority — never to a TheJordans employee or a personal account.',
        ],
      },
      {
        heading: 'No surprise fees while in transit',
        body: [
          'Once a shipment is booked and paid for, we do not add new charges while it is on its way. A shipment is never held back until someone pays an extra "insurance", "clearance", "activation" or "account setup" fee.',
          'If the sender changes the booking (for example a new address or a faster service), we send a revised written quote to the sender for approval first.',
        ],
      },
      {
        heading: 'How we accept payment',
        body: [
          'We only take payment through the methods listed on your official quote or invoice. We never ask for payment in gift cards, cryptocurrency or transfers to a personal account. If anyone asks you to pay that way in our name, do not pay — contact us.',
        ],
      },
    ],
  },
  {
    slug: 'pet-transport',
    title: 'Pet Transport Policy',
    short: 'Keeping animals safe, comfortable and legal on the move.',
    icon: 'hand',
    intro:
      "Your pet's safety and well-being come first. This policy sets out what is needed before an animal can travel with us.",
    sections: [
      {
        heading: 'Travel crate',
        body: ['Every pet must travel in a suitable crate that meets airline and animal-transport rules (IATA Live Animals Regulations).'],
        points: [
          'Big enough for the pet to stand, turn around and lie down naturally',
          'Sturdy, well ventilated and securely closed',
          'Fitted with food and water bowls that can be filled from outside',
          'Labelled with the pet’s name and the sender’s and receiver’s contact details',
        ],
      },
      {
        heading: 'Using your own crate or ours',
        body: [
          'You may supply your own approved crate, or we can supply one. If we supply it, the price is shown on the sender’s itemised quote and paid at booking along with the rest of the shipment. There is no separate crate payment requested later, and the receiver is never asked to pay for the crate.',
        ],
      },
      {
        heading: 'Health and paperwork',
        points: [
          'A recent health certificate from a licensed veterinarian',
          'Up-to-date vaccination records (including rabies where required)',
          'Any import permits or microchip requirements for the destination',
        ],
        body: ['The sender is responsible for providing the following before travel. We will tell you exactly what your route requires when you book.'],
      },
      {
        heading: 'Welfare during transport',
        body: [
          'We only book routes and carriers that accept live animals, avoid extreme temperatures where possible, and keep the sender informed with live tracking from collection to hand-over.',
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
          'Ask for a refundable deposit that will be "paid back after delivery"',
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
