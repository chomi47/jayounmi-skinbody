import type { Metadata } from 'next';
import { CARE_PROGRAMS } from './programs';

export const SITE_URL = 'https://jayounmi-skinbody.com';
export const SITE_NAME = '자연미피부바디';
export const OG_IMAGE = '/og-image.png';
export const HOME_OG_IMAGE = '/og-home-face-contour-20261226.png';

export const pageSeo = {
  '/': {
    title: '대구 얼굴윤곽관리 | 자연미피부바디',
    description: '대구 수성구 신매동 1인 관리실. 얼굴윤곽관리를 중심으로 산전·산후관리와 전신관리를 현재 상태에 맞춰 상담합니다. 25년 경력 원장이 직접 관리합니다.',
  },
  '/about': {
    title: '자연미 소개 | 얼굴윤곽관리 중심의 자연미피부바디',
    description: '얼굴윤곽관리를 중심으로 산전·산후관리와 전신관리까지 한 분씩 상담하는 자연미피부바디의 관리 철학을 소개합니다.',
  },
  '/prenatal': {
    title: '산전관리 안내 | 자연미피부바디',
    description: '임신 주수와 당일 컨디션을 확인하고 복부에 부담을 주지 않는 편안한 자세로 진행하는 자연미피부바디 산전관리 안내입니다.',
  },
  '/postnatal': {
    title: '산후관리 안내 | 자연미피부바디',
    description: '출산 방법과 회복 시기, 수면과 수유 등 현재 생활을 먼저 듣고 몸에 부담이 되지 않는 범위에서 진행하는 산후관리 안내입니다.',
  },
  '/face-care': {
    title: '얼굴윤곽 집중관리 안내 | 자연미피부바디',
    description: '오랫동안 이어온 약손의 얼굴관리 경험을 바탕으로 그날의 피부 상태와 얼굴 라인을 살펴 손으로 세심하게 관리하는 얼굴 집중 프로그램입니다.',
  },
  '/body-care': {
    title: '체형·약손관리 안내 | 자연미피부바디',
    description: '자세와 생활 습관, 불편한 부위를 상담한 뒤 전신 또는 얼굴을 포함한 관리 방향을 함께 정하는 체형·약손관리 안내입니다.',
  },
  '/programs': {
    title: '프로그램·이용 안내 | 자연미피부바디',
    description: '얼굴윤곽·바디 관리의 1회 및 10회 가격과 산전·산후·시그니처 관리의 1회 가격을 안내합니다.',
  },
  '/reviews': {
    title: '후기·자주 묻는 질문 | 자연미피부바디',
    description: '자연미피부바디 예약 전 자주 묻는 질문과 준비사항을 안내합니다. 고객 후기는 동의를 받은 실제 원문만 확인 후 게시합니다.',
  },
  '/contact': {
    title: '상담예약·이용 안내 | 자연미피부바디',
    description: '현재 몸 상태와 희망 일정을 먼저 듣고 관리 가능 여부와 프로그램 구성을 안내하는 자연미피부바디 1:1 상담예약 페이지입니다.',
  },
  '/blog': {
    title: '자연미 블로그 | 얼굴윤곽관리·산전산후·전신관리',
    description: '얼굴윤곽관리를 중심으로 산전·산후관리와 전신관리의 상담 전 확인사항을 전하는 자연미피부바디 블로그입니다.',
  },
} as const;

export function absoluteUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function createMetadata(
  path: string,
  title: string,
  description: string,
  type: 'website' | 'article' = 'website',
  image = OG_IMAGE,
  imageAlt = '자연미피부바디 산전·산후 집중관리',
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type,
      locale: 'ko_KR',
      siteName: SITE_NAME,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HealthAndBeautyBusiness',
  '@id': `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: absoluteUrl('/images/natural-beauty-logo.png'),
  image: absoluteUrl(OG_IMAGE),
  description: pageSeo['/'].description,
  telephone: '+82-10-5131-7117',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '신매로 8길 8-5',
    addressLocality: '대구광역시',
    addressCountry: 'KR',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: '자연미피부바디 관리 프로그램',
    itemListElement: CARE_PROGRAMS.map(program => programOfferJsonLd(program)),
  },
};

export function programOfferJsonLd(program: (typeof CARE_PROGRAMS)[number]) {
  return {
    '@type': 'Offer',
    name: program.name,
    price: String(program.price),
    priceCurrency: 'KRW',
    url: absoluteUrl(program.path),
    itemOffered: {
      '@type': 'Service',
      name: program.name,
      description: program.durationMinutes
        ? `${program.durationMinutes}분 ${program.description}`
        : program.description,
      url: absoluteUrl(program.path),
      provider: { '@id': `${SITE_URL}/#business` },
    },
  };
}

export const programCatalogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  '@id': `${absoluteUrl('/programs')}#catalog`,
  name: '자연미피부바디 프로그램 안내',
  url: absoluteUrl('/programs'),
  itemListElement: CARE_PROGRAMS.map(program => programOfferJsonLd(program)),
};
