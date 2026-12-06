import { safeAffiliateUrl } from '@/lib/affiliate';

export const verifiedStoreTitles: Record<string, string> = {
    shokz: '샥즈 할인·회원 혜택',
    toyotarent: '토요타렌트카 할인 조건',
};

export default function VerifiedStoreBenefits({ storeId, affiliateUrl }: { storeId: string; affiliateUrl: string | null }) {
    if (!verifiedStoreTitles[storeId]) return null;
    const shokz = storeId === 'shokz';
    const link = safeAffiliateUrl(affiliateUrl);
    const items = shokz ? [
        ['첫 구매 5% 쿠폰 + 3,000P', '공식몰 신규 회원 가입 혜택입니다. 공통 입력 코드가 아닌 회원 계정 발급 쿠폰이며, 대상 상품·사용기한·포인트 사용 조건은 내 쿠폰함에서 확인하세요. 네이버페이 결제는 포인트 적립 대상이 아닙니다.'],
        ['워런티 종료 제품 보상판매', '정식 수입 정품 반납 시 반납 제품 공식 판매가의 30% 금액을 새 제품 가격에서 할인합니다. 새 제품 가격의 30% 할인이 아닙니다. 고객센터·1:1 상담 신청, 출시 3개월 이내 신제품 제외, 다른 이벤트와 중복 불가입니다.'],
    ] : [
        ['JCB 5% · 지정 경로 예약 필수', '2026.04.01~2027.03.31 공식 JCB 행사입니다. 지정 페이지 예약 후 JCB 결제 시 세전 시간당 요금 5% 할인. 여행사 상품·도서산간·월정액·일부 행사 상품 등은 제외됩니다. 아래 기존 예약 링크에서 적용되는지는 확인되지 않았으며 자동 적용을 보장하지 않습니다.'],
        ['일본 회원 10%·골드 20%는 별도 조건', '일본 공식 회원 예약 제도이며 기본요금 대상, 보험·부대요금 제외입니다. 일부 차종은 최대 10%, 다른 회원 할인과 중복 불가. 한국어 예약이나 아래 링크에도 같은 혜택이 적용된다고 볼 수 없습니다. 예약 전 이용 영업소에 확인하세요.'],
    ];
    return <section data-verified-benefits={storeId} className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-4 sm:p-6">
        <p className="text-xs font-semibold text-blue-800">공식 안내 확인 · 2026.12.06</p>
        <h2 className="mt-2 text-xl font-extrabold text-slate-900">{shokz ? '회원 쿠폰과 보상판매를 먼저 확인하세요' : '예약 경로별 할인 조건을 구분하세요'}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">{items.map(([title, text]) => <article key={title} className="rounded-xl bg-white p-4"><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
        <p className="mt-3 text-xs leading-6 text-slate-600">{shokz ? '공식몰 회원센터·워런티 정책 기준. 상시 제도는 변경될 수 있으며, 실제 주문의 쿠폰 적용은 확인하지 않았습니다.' : 'JCB 공식 행사·토요타 공식 할인 제도 기준. 확인된 공통 입력 할인코드는 없습니다. 할인액뿐 아니라 보험·옵션·취소 조건을 포함한 최종 요금을 비교하세요.'}</p>
        {link && <a href={link} target="_blank" rel="sponsored nofollow noopener noreferrer" className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-blue-700 px-4 py-3 text-center text-sm font-bold text-white">{shokz ? '샥즈 상품 가격 확인' : '토요타 예약 요금 확인'} ↗</a>}
    </section>;
}
