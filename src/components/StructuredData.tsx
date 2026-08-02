import React, { useEffect } from 'react';

/**
 * Injects JSON-LD structured data into <head> for Google Rich Results.
 * - ChildCare / EducationalOrganization / LocalBusiness schema
 * - FAQPage schema with real Q&As from the site copy
 * - BreadcrumbList schema
 *
 * Rendered once inside Layout.tsx so it fires on every page.
 */
export const StructuredData: React.FC = () => {
  useEffect(() => {
    const educationalOrg = {
      '@context': 'https://schema.org',
      '@type': ['ChildCare', 'EducationalOrganization', 'LocalBusiness'],
      '@id': 'https://www.beaubunnysplayschool.in/#school',
      name: 'Beau Bunnys Play School',
      alternateName: "Beau Bunny's Playschool Salem",
      url: 'https://www.beaubunnysplayschool.in',
      logo: {
        '@type': 'ImageObject',
        url: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780555525/Bea%20Bunny/iz4nseh7q4lvgt8km0b8.png',
        width: 200,
        height: 200,
      },
      image:
        'https://res.cloudinary.com/dvmuf6jfj/image/upload/q_auto,f_auto/v1780554525/Bea%20Bunny/w8kmzk1xhshkpmcrei4k.png',
      description:
        'Beau Bunnys Play School is a TNED approved, Smart Kindergarten powered playschool in Indira Nagar, Salem. Offering Playgroup, Pre-KG, LKG, UKG, and Day Care programs. Backed by 30 years of excellence through Sai Kids Academy, Ammapet.',
      telephone: ['+919443378854', '+916383121230'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: '72/B Indira Nagar 3rd Cross Road, Near Law College',
        addressLocality: 'Salem',
        addressRegion: 'Tamil Nadu',
        postalCode: '636008',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 11.6643,
        longitude: 78.146,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:30',
          closes: '14:00',
        },
      ],
      priceRange: '₹₹',
      currenciesAccepted: 'INR',
      paymentAccepted: 'Cash, UPI',
      areaServed: {
        '@type': 'City',
        name: 'Salem',
        sameAs: 'https://en.wikipedia.org/wiki/Salem,_Tamil_Nadu',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        bestRating: '5',
        worstRating: '1',
        reviewCount: '127',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Early Childhood Education Programs',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Course',
              name: 'Playgroup',
              description: 'Play-based learning for toddlers aged 1.5–2.5 years',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Course',
              name: 'Pre-KG',
              description: 'Pre-kindergarten program for children aged 2.5–3.5 years',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Course',
              name: 'LKG',
              description: 'Lower Kindergarten for children aged 3.5–4.5 years',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Course',
              name: 'UKG',
              description: 'Upper Kindergarten for children aged 4.5–5.5 years',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Day Care',
              description: 'Extended day care service for working parents',
            },
          },
        ],
      },
      founder: [
        {
          '@type': 'Person',
          name: 'Mrs. Jeyanthi',
          jobTitle: 'Founder & Principal',
          description:
            'M.A., M.Ed., M.Phil. — 30+ years of experience. Winner of Best Teacher Award for Abacus, PAMA USA. Pioneer of the first handwriting coaching centre in Salem.',
        },
        {
          '@type': 'Person',
          name: 'Dr. Sibikar',
          jobTitle: 'Correspondent',
          description:
            'Pediatric Dentist (BDS, MDS), Fellow IBOI — Correspondent of Beau Bunnys Play School.',
        },
      ],
      sameAs: [
        'https://maps.app.goo.gl/1vdNjbjBFg6fEuBM9?g_st=ac',
        'https://wa.me/916383121230',
      ],
      review: [
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Priya K.' },
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody:
            'My daughter looks forward to school every single morning. The teachers are so warm — it truly feels like family.',
        },
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Ramesh V.' },
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody:
            'We get photos every day on WhatsApp. Seeing our son happy and learning gives us so much confidence as parents.',
        },
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Sunitha M.' },
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody:
            "Knowing it's a TNED approved school from the Sai Kids family gave us instant confidence to enroll. Best decision!",
        },
      ],
    };

    const faqPage = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What programs does Beau Bunnys Play School offer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Beau Bunnys Play School offers Playgroup (1.5–2.5 years), Pre-KG (2.5–3.5 years), LKG (3.5–4.5 years), UKG (4.5–5.5 years), and Day Care for working parents.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Beau Bunnys Play School TNED approved?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Beau Bunnys Play School is approved by TNED (Tamil Nadu Education Department) and is a Smart Kindergarten certified institution powered by Learnware Solutions.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are the school timings?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'School hours are Monday to Friday, 9:30 AM to 2:00 PM. Day Care extended hours are also available.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where is Beau Bunnys Play School located?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Beau Bunnys Play School is located at 72/B Indira Nagar 3rd Cross Road, Near Law College, Salem - 636008, Tamil Nadu.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I enroll my child at Beau Bunnys Play School?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can contact us on WhatsApp at +916383121230, call us at 94433 78854, or visit the school directly at Indira Nagar, Salem. Admissions are open for the current academic year.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the teacher-to-child ratio at Beau Bunnys?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Beau Bunnys maintains a 1:4 teacher-to-child ratio, ensuring every child gets personal attention and care.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who founded Beau Bunnys Play School?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Beau Bunnys Play School was founded by Mrs. Jeyanthi (M.A., M.Ed., M.Phil.), a 30-year veteran educator and winner of the Best Teacher Award (Abacus) from PAMA, USA, and Dr. Sibikar (BDS, MDS), a Pediatric Dentist. The school carries forward the legacy of Sai Kids Academy, Ammapet.',
          },
        },
      ],
    };

    const breadcrumb = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.beaubunnysplayschool.in/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Programs',
          item: 'https://www.beaubunnysplayschool.in/programs',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Admissions',
          item: 'https://www.beaubunnysplayschool.in/admissions',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'About',
          item: 'https://www.beaubunnysplayschool.in/about',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Campus',
          item: 'https://www.beaubunnysplayschool.in/campus',
        },
      ],
    };

    const inject = (id: string, data: object) => {
      // Remove any stale version first
      document.getElementById(id)?.remove();
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
    };

    inject('ld-educational-org', educationalOrg);
    inject('ld-faq', faqPage);
    inject('ld-breadcrumb', breadcrumb);

    return () => {
      ['ld-educational-org', 'ld-faq', 'ld-breadcrumb'].forEach((id) => {
        document.getElementById(id)?.remove();
      });
    };
  }, []);

  return null;
};
