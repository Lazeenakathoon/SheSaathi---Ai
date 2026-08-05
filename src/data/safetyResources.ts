import { SafetyResource } from '../types';

export const SAFETY_RESOURCES: SafetyResource[] = [
  {
    country: 'India',
    countryCode: 'IN',
    resources: [
      {
        name: 'Women Helpline (National)',
        phone: '1091',
        description: '24/7 National Emergency helpline for women in distress.',
        availableHours: '24/7',
        type: 'emergency',
      },
      {
        name: 'National Commission for Women (NCW)',
        phone: '7827170170',
        description: '24/7 Helpline for domestic violence, harassment, and legal aid guidance.',
        availableHours: '24/7',
        type: 'domestic_violence',
      },
      {
        name: 'National Emergency Number',
        phone: '112',
        description: 'All-in-one emergency helpline (Police, Fire, Medical).',
        availableHours: '24/7',
        type: 'emergency',
      },
      {
        name: 'KIRAN Mental Health Helpline',
        phone: '1800-599-0019',
        description: 'Toll-free mental health support by Ministry of Social Justice.',
        availableHours: '24/7',
        type: 'mental_health',
      },
      {
        name: 'National Cyber Crime Helpline',
        phone: '1930',
        description: 'Report online harassment, cyberstalking, or financial fraud.',
        availableHours: '24/7',
        type: 'cyber_safety',
      },
      {
        name: 'Vandrevala Foundation',
        phone: '+91 9999 666 555',
        description: 'Free emotional distress and crisis counselling helpline.',
        availableHours: '24/7',
        type: 'mental_health',
      }
    ]
  },
  {
    country: 'United States',
    countryCode: 'US',
    resources: [
      {
        name: 'Emergency Services',
        phone: '911',
        description: 'Immediate police, medical, and fire emergency.',
        availableHours: '24/7',
        type: 'emergency',
      },
      {
        name: 'National Domestic Violence Hotline',
        phone: '1-800-799-7233',
        description: 'Text START to 88788 for free, confidential support.',
        availableHours: '24/7',
        type: 'domestic_violence',
      },
      {
        name: 'Suicide & Crisis Lifeline',
        phone: '988',
        description: 'Free and confidential support for individuals in distress.',
        availableHours: '24/7',
        type: 'mental_health',
      },
      {
        name: 'RAINN (Sexual Assault Hotline)',
        phone: '1-800-656-4673',
        description: 'National Sexual Assault Telephone Hotline.',
        availableHours: '24/7',
        type: 'domestic_violence',
      }
    ]
  },
  {
    country: 'United Kingdom',
    countryCode: 'GB',
    resources: [
      {
        name: 'Emergency Services',
        phone: '999',
        description: 'Police, Ambulance, and Fire emergency services.',
        availableHours: '24/7',
        type: 'emergency',
      },
      {
        name: 'National Domestic Abuse Helpline',
        phone: '0808 2000 247',
        description: 'Freephone 24-hour helpline run by Refuge.',
        availableHours: '24/7',
        type: 'domestic_violence',
      },
      {
        name: 'Samaritans Mental Health',
        phone: '116 123',
        description: 'Confidential emotional support for anyone in distress.',
        availableHours: '24/7',
        type: 'mental_health',
      }
    ]
  },
  {
    country: 'Canada',
    countryCode: 'CA',
    resources: [
      {
        name: 'Emergency Services',
        phone: '911',
        description: 'Immediate police, fire, or medical emergency.',
        availableHours: '24/7',
        type: 'emergency',
      },
      {
        name: 'ShelterSafe (Domestic Violence)',
        phone: '1-866-863-0511',
        description: 'Connects women experiencing violence with local shelters.',
        availableHours: '24/7',
        type: 'domestic_violence',
      },
      {
        name: 'Suicide Crisis Helpline',
        phone: '988',
        description: 'Call or text 988 for toll-free crisis support across Canada.',
        availableHours: '24/7',
        type: 'mental_health',
      }
    ]
  },
  {
    country: 'Australia',
    countryCode: 'AU',
    resources: [
      {
        name: 'Emergency Services (Triple Zero)',
        phone: '000',
        description: 'Emergency police, fire, ambulance.',
        availableHours: '24/7',
        type: 'emergency',
      },
      {
        name: '1800RESPECT',
        phone: '1800 737 732',
        description: 'National sexual assault, domestic and family violence service.',
        availableHours: '24/7',
        type: 'domestic_violence',
      },
      {
        name: 'Lifeline Australia',
        phone: '13 11 14',
        description: 'Crisis support and suicide prevention services.',
        availableHours: '24/7',
        type: 'mental_health',
      }
    ]
  }
];

export const SAFETY_STEPS = [
  {
    step: 1,
    title: 'Prioritize Immediate Physical Safety',
    desc: 'If you feel in physical danger, step away into a populated or locked space immediately if possible.'
  },
  {
    step: 2,
    title: 'Inform a Trusted Contact',
    desc: 'Send a quick message or call a close friend, relative, or neighbor letting them know where you are.'
  },
  {
    step: 3,
    title: 'Document Unsafe Incidents',
    desc: 'Keep dates, times, screenshots, or voice recordings of harassing messages or threats in a safe location.'
  },
  {
    step: 4,
    title: 'Contact Local Verified Emergency Helplines',
    desc: 'Call verified helplines in your region for immediate shelter, legal advice, or protection.'
  }
];
