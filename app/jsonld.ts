export const siteUrl = "https://devinedigitalacademy.co.in";

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      "url": siteUrl,
      "name": "Devine Digital Academy",
      "alternateName": ["DDA", "Devine Digital"],
      "description": "Devine Digital Academy provides affordable, practical digital marketing training and freelancing mastery in Hindi for just ₹999.",
      "publisher": {
        "@id": `${siteUrl}/#organization`
      },
      "inLanguage": ["hi", "en-IN"]
    },
    {
      "@type": "EducationalOrganization",
      "@id": `${siteUrl}/#organization`,
      "name": "Devine Digital Academy",
      "legalName": "Devine Digital Academy",
      "url": siteUrl,
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/devine_logo.png`,
        "caption": "Devine Digital Academy"
      },
      "image": `${siteUrl}/devine_og_banner.png`,
      "description": "Devine Digital Academy is a premier practical digital marketing training institute founded by Mr. Vivek Maurya. Master Facebook Ads, Google Ads, lead generation, client closing, and freelancing.",
      "founder": {
        "@id": `${siteUrl}/#instructor`
      },
      "sameAs": [
        "https://search.google.com/local/reviews?placeid=ChIJeYV5yA_kDDkR8Z_Lh6s8aJc"
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "9",
        "bestRating": "5",
        "worstRating": "1"
      }
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#instructor`,
      "name": "Mr. Vivek Maurya",
      "jobTitle": "Co-Founder, Digital Marketing Consultant & Trainer",
      "worksFor": {
        "@id": `${siteUrl}/#organization`
      },
      "description": "Digital marketing consultant with 12+ years of performance marketing and client acquisition experience. Co-founder of Devine Digital Academy.",
      "url": siteUrl
    },
    {
      "@type": "Course",
      "@id": `${siteUrl}/#course`,
      "name": "Digital Marketing & Freelancing Mastery Course — Devine Digital Academy",
      "description": "Basic to Advanced practical digital marketing training in Hindi. Learn Facebook & Instagram Ads, Google Ads, lead generation, client closing, and freelancing for just ₹999 with lifetime access and certification.",
      "courseCode": "DDA-DM-01",
      "educationalLevel": "Beginner to Advanced",
      "educationalCredentialAwarded": "Digital Marketing Academy Completion Certificate",
      "inLanguage": "hi",
      "provider": {
        "@id": `${siteUrl}/#organization`
      },
      "instructor": {
        "@id": `${siteUrl}/#instructor`
      },
      "offers": [
        {
          "@type": "Offer",
          "price": "999",
          "priceCurrency": "INR",
          "category": "Paid",
          "availability": "https://schema.org/InStock",
          "url": siteUrl,
          "validFrom": "2024-01-01"
        }
      ],
      "hasCourseInstance": [
        {
          "@type": "CourseInstance",
          "courseMode": "Online",
          "courseWorkload": "PT20H",
          "inLanguage": "hi",
          "instructor": {
            "@id": `${siteUrl}/#instructor`
          }
        }
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "9",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Lakhwinder Chouhan" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Devine academy offers an excellent experience for students. The curriculum is very relevant and covers important topics."
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Nilofar digital" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "My experience at devine academy was exceptional the curriculum was robust and engaging for all students"
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Rajnish Goyal" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "I did a digital marketing course from them and i landed a consultancy job in the same field, Great experience."
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Parveen Garg" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Thankyou Devine Digital Academy. I have learnt a Digital Marketing Couse. I'm working as a freelance and learn 50,000 per month."
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Twinkle Garg" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Maine yaha c Digital Marketing ka course sikha hai...Trainers are very good...main as a Social Media Manager work Kar Rahi hu...thank you devine Digital academy."
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "amisha goyal" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Outstanding digital marketing course! The mentor is highly knowledgeable, and the support is top-notch."
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Satyam Kumar Maurya" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Great learning experience. Practical ad setup and lead generation strategies were very useful."
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Neelu Khan" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Very affordable course compared to others. Highly recommended for work from home options."
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Isha Kaushik" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "The certification program is great and Vivek sir explains everything in a very simple language."
        }
      ],
      "syllabusSections": [
        {
          "@type": "Syllabus",
          "name": "01. Digital Marketing Fundamentals",
          "description": "Core concepts that underpin every successful campaign"
        },
        {
          "@type": "Syllabus",
          "name": "02. Facebook & Instagram Ads (Live Setup)",
          "description": "Live ad setup with real targeting strategies"
        },
        {
          "@type": "Syllabus",
          "name": "03. Google Ads Basics Training Program",
          "description": "Search, Display & remarketing campaigns"
        },
        {
          "@type": "Syllabus",
          "name": "04. Lead Generation Method",
          "description": "Build systems that attract consistent, quality leads"
        },
        {
          "@type": "Syllabus",
          "name": "05. How to Find Clients for business",
          "description": "Where to find clients and how to approach them"
        },
        {
          "@type": "Syllabus",
          "name": "06. How to Communicate to the Clients",
          "description": "Scripts, proposals, and professional handling"
        },
        {
          "@type": "Syllabus",
          "name": "07. Freelancing Setup (Fiverr, Upwork Guide)",
          "description": "Fiverr, Upwork profiles that get hired"
        },
        {
          "@type": "Syllabus",
          "name": "08. How to Setup Pricing Strategy",
          "description": "Package your skills for maximum revenue"
        },
        {
          "@type": "Syllabus",
          "name": "09. How to do Campaign Management",
          "description": "Day-to-day management of live campaigns"
        },
        {
          "@type": "Syllabus",
          "name": "10. Reporting & Client Handling",
          "description": "Client-ready reports that retain business"
        },
        {
          "@type": "Syllabus",
          "name": "11. Advanced Growth Strategies",
          "description": "Scaling techniques used by top agencies"
        },
        {
          "@type": "Syllabus",
          "name": "12. How to Close Deals and Get Paid Easily",
          "description": "Proven frameworks to convert prospects into paying clients"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is this course suitable for complete beginners?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely. The course starts from zero — no prior marketing or technical knowledge needed. Mr. Vivek Maurya has specifically designed this for people entering digital marketing for the first time."
          }
        },
        {
          "@type": "Question",
          "name": "How do I access the course after payment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Immediately after successful payment, you'll receive login credentials on your email. The course is app-based and accessible 24/7 from your mobile phone."
          }
        },
        {
          "@type": "Question",
          "name": "Is there lifetime access?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Once enrolled, you get lifetime access to all 30 video lessons and any future updates added to the curriculum."
          }
        },
        {
          "@type": "Question",
          "name": "Will I receive a certificate?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Upon completion, you receive an industry-recognized Digital Marketing certificate from Devine Digital Academy that you can showcase to clients and employers."
          }
        },
        {
          "@type": "Question",
          "name": "Why is it priced at only ₹999?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our mission is to make quality skill development accessible to everyone. While institutes charge ₹10,000–₹20,000, we believe financial barriers shouldn't stop talented people from growing."
          }
        },
        {
          "@type": "Question",
          "name": "Can I earn money after this course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The course is structured around practical, income-generating skills — running ads, getting clients, setting up freelance profiles, and closing deals. Many students start earning within weeks."
          }
        }
      ]
    },
    {
      "@type": "VideoObject",
      "@id": `${siteUrl}/#video-overview`,
      "name": "Mr. Vivek Maurya — Course Overview & Strategy | Devine Digital Academy",
      "description": "Learn how Devine Digital Academy's mobile-app training helps you build high-value freelancing skills from home with real campaign setups.",
      "thumbnailUrl": "https://img.youtube.com/vi/2wx8YFyenbc/sddefault.jpg",
      "uploadDate": "2024-01-01T00:00:00+05:30",
      "embedUrl": "https://www.youtube-nocookie.com/embed/2wx8YFyenbc"
    },
    {
      "@type": "VideoObject",
      "@id": `${siteUrl}/#video-aarti`,
      "name": "Aarti Rai Review — Devine Digital Academy Student Success Story",
      "description": "Success story of lead gen and digital marketing course completion at Devine Digital Academy.",
      "thumbnailUrl": "https://img.youtube.com/vi/YqWambOuoC0/hqdefault.jpg",
      "uploadDate": "2024-01-01T00:00:00+05:30",
      "embedUrl": "https://www.youtube-nocookie.com/embed/YqWambOuoC0"
    },
    {
      "@type": "VideoObject",
      "@id": `${siteUrl}/#video-doshant`,
      "name": "Doshant Singh Review — Devine Digital Academy Student Success Story",
      "description": "Student shares his results running ads and closing remote clients with Devine Digital Academy.",
      "thumbnailUrl": "https://img.youtube.com/vi/eQh4P4bl5TA/hqdefault.jpg",
      "uploadDate": "2024-01-01T00:00:00+05:30",
      "embedUrl": "https://www.youtube-nocookie.com/embed/eQh4P4bl5TA"
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/#breadcrumb`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Devine Digital Academy",
          "item": siteUrl
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Digital Marketing Course",
          "item": `${siteUrl}/#course`
        }
      ]
    }
  ]
};
