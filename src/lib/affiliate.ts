// Exact destinations only. LinkPrice short URLs: owner A100703639 in saved 2026-11-02 redirect receipts.
// Long URLs: owner checked 2026-11-04. Trip.com and GamsGo: user-supplied / owner dashboard.
// New or changed URLs remain blocked until ownership is verified and this registry is updated.
const verifiedAffiliateUrls = new Set([
  // User-supplied Shokz CouponTalk exclusive, December 2026.
  "http://app.ac/XqDzVa233",
  // User supplied for Hotels.com Guam GUAM12 code, 2026-12-09.
  "http://app.ac/Q3CVjGJ43",
  // User supplied Agoda partner CID 1959989 campaign URLs, 2026-12-02.
  "https://www.agoda.com/ko-kr/EndofYearSale?cid=1959989",
  "https://www.agoda.com/ko-kr/ChristmasSale?cid=1959989",
  // User supplied for AliExpress Black Friday, 2026-11-18.
  "http://app.ac/VEwfOfS63",
  // User supplied for Shokz OpenDot One, 2026-11-17.
  "http://app.ac/pEwL6dS53",
  // User supplied for Agoda Mega Sale, 2026-11-17.
  "http://app.ac/jEwLhFS93",
  // 44 approved merchants: exact generated URLs verified in owner dashboard, 2026-11-13.
  "https://lpweb.kr/click.php?m=yes24&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=soomgo&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=kbbook&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=hmall&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=emart&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=momq&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=woori&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=cjbrand&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=posty&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=nsseshop&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=gseshop&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=ssglive&a=A100703639&l=0000",
  "https://newtip.net/click.php?m=pulmuone&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=thirtymall&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=eyoumall&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=gongyoung&a=A100703639&l=0000",
  "https://newtip.net/click.php?m=boribori&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=tstation&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=joseph&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=arket&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=jejupass&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=mycredit1&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=hfashion&a=A100703639&l=0000",
  "https://newtip.net/click.php?m=exvpn&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=jestina&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=hbx&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=shein&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=ashford1&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=udemy&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=stories&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=benetton1&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=signgate&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=cappstory&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=ypbooks&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=lensbank&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=barobill&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=woot&a=A100703639&l=0000",
  "https://newtip.net/click.php?m=allcredit&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=finishline&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=60saju&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=fanatical&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=macys&a=A100703639&l=0000",
  "https://newtip.net/click.php?m=operandi&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=stockx&a=A100703639&l=0000",
  // User supplied for Farfetch Black Friday, 2026-11-13.
  "http://app.ac/WqDcYZ243",
  "http://app.ac/uAVLA3503",
  // Verified in CouponTalk LinkPrice and Coupang Partners dashboards on 2026-11-09.
  "https://lpweb.kr/click.php?m=clubclio&a=A100703639&l=0000",
  "https://lpweb.kr/click.php?m=refurlab&a=A100703639&l=0000",
  "https://link.coupang.com/a/iwRfhZFJ7s",
  "https://link.coupang.com/a/iiBsQ3ICM8",
  "https://link.coupang.com/a/iiBupunjEG",
  "https://link.coupang.com/a/guAjAfbfFI",
  "http://app.ac/0AGz5W523",
  "http://app.ac/1AGAWJ543",
  "http://app.ac/1tVEwHM63",
  "http://app.ac/63MI6PJ53",
  "http://app.ac/6tVtKdM13",
  "http://app.ac/7ECEthS43",
  "http://app.ac/8AGHxa533",
  "http://app.ac/8AGzzP533",
  "http://app.ac/8ECNN5S03",
  "http://app.ac/8tVSHQM43",
  "http://app.ac/CqnQ0J293",
  "http://app.ac/GjwjqSa03",
  "http://app.ac/HECxT0S53",
  "http://app.ac/JEChvZS83",
  "http://app.ac/MqnwNu283",
  "http://app.ac/MtVObZM23",
  "http://app.ac/N3M3AzJ63",
  "http://app.ac/OtV2tAM23",
  "http://app.ac/OtVObZM03",
  "http://app.ac/Rjwjqda23",
  "http://app.ac/SAGH3Z533",
  "http://app.ac/VEMqFTS13",
  "http://app.ac/VbwKCIl53",
  "http://app.ac/WtVCG8M03",
  "http://app.ac/YECEt0S33",
  "http://app.ac/aECEtUS23",
  "http://app.ac/bECEt7S13",
  "http://app.ac/ctGrdHM73",
  "http://app.ac/gqnwyu253",
  "http://app.ac/htVtKhM53",
  "http://app.ac/iAGAWH593",
  "http://app.ac/j36qrMJ93",
  "http://app.ac/kbp2UNl23",
  "http://app.ac/mjwjq4a33",
  "http://app.ac/oqVr9v233",
  "http://app.ac/oqnq8h233",
  "http://app.ac/qEMl6CS43",
  "http://app.ac/qjwzata23",
  "http://app.ac/qtVyE4M23",
  "http://app.ac/rbp6znl53",
  "http://app.ac/rbpHE1l53",
  "http://app.ac/rqnHXf283",
  "http://app.ac/tqnaOA273",
  "http://app.ac/vECHwCS73",
  "http://app.ac/xtnq6XM23",
  "http://app.ac/ytV2bvM03",
  "https://bestmore.net/click.php?m=agoda&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=dosirak1&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fdosirakesim.com",
  "https://bestmore.net/click.php?m=gmarket&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=http%3A%2F%2Fwww.gmarket.co.kr",
  "https://bestmore.net/click.php?m=iherb&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=http%3A%2F%2Fkr.iherb.com",
  "https://bestmore.net/click.php?m=lenovo&a=A100703639&l=9999&tu=https%3A%2F%2Fwww.lenovo.com%2Fkr%2Fko%2Fpc",
  "https://bestmore.net/click.php?m=lgecom&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.lge.co.kr%2F",
  "https://bestmore.net/click.php?m=nordvpn2&a=A100703639&l=0000",
  "https://bestmore.net/click.php?m=rakutentr&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Ftravel.rakuten.com",
  "https://bestmore.net/click.php?m=shockzkr&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fshokz.co.kr%2Fshop%2Fopendotsone",
  "https://bestmore.net/click.php?m=traveloka&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.traveloka.com%2Fko-kr",
  "https://click.linkprice.com/click.php?m=clubclio&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fclubclio.co.kr%2Fevent%2FeventDetail%2F457",
  "https://click.linkprice.com/click.php?m=lotteon&a=A100703639&l=9999&l_cd1=D&l_cd2=H&tu=https%3A%2F%2Fwww.lotteon.com%2Fp%2Fproduct%2FLE1220884722",
  "https://click.linkprice.com/click.php?m=shockzkr&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fshokz.co.kr%2Fpages%2Fair-series-preheat",
  "https://click.linkprice.com/click.php?m=usimsa&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.usimsa.com%2F",
  "https://lase.kr/click.php?m=072com&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=expedia&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.expedia.co.kr%2Flp%2Fb%2Flinkprice",
  "https://lase.kr/click.php?m=expedia&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.expedia.co.kr%2Flp%2Flinkprice",
  "https://lase.kr/click.php?m=hotelskr&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.hotels.com%2Flp%2Fb%2Flinkprice",
  "https://lase.kr/click.php?m=hotelskr&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.hotels.com%2Flp%2Fb%2Fsummer26lp",
  "https://lase.kr/click.php?m=klook&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.klook.com%2Fko%2F%3Fspm%3DTetris_Promo.TopNavigation.BackHome%26clickId%3D4afe9d9301",
  "https://lase.kr/click.php?m=klook&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.klook.com%2Fko%2F%3Fspm%3DTetris_Promo.TopNavigation.BackHome%26clickId%3Dd4a7d0e28d",
  "https://lase.kr/click.php?m=klook&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.klook.com%2Fko%2Fdestination%2Fco1012-japan%2F",
  "https://lase.kr/click.php?m=shockzkr&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fshokz.co.kr%2Fshop%2Fopenfit2plus",
  "https://lase.kr/click.php?m=socar&a=A100703639&l=0000",
  "https://lase.kr/click.php?m=toyotarent&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=agoda&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=http%3A%2F%2Fwww.agoda.com%2Fko-kr%2Fpartners%2Fpartnersearch.aspx",
  "https://linkmoa.kr/click.php?m=babybjorn&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=gocity&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fgocity.com%2Fko",
  "https://linkmoa.kr/click.php?m=hcombine2&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.hotelscombined.co.kr",
  "https://linkmoa.kr/click.php?m=smk&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=traveloka&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=usimsa&a=A100703639&l=0000",
  "https://linkmoa.kr/click.php?m=wconcept&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=http%3A%2F%2Fwww.wconcept.co.kr",
  "https://lpweb.kr/click.php?m=11st&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.11st.co.kr%2Fmain",
  "https://lpweb.kr/click.php?m=auction&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=http%3A%2F%2Fwww.auction.co.kr",
  "https://lpweb.kr/click.php?m=halfclub1&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.halfclub.com",
  "https://lpweb.kr/click.php?m=himart&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.e-himart.co.kr%2Fapp%2Fdisplay%2Fmain%3Ftab%3D10015128",
  "https://lpweb.kr/click.php?m=klook&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.klook.com%2Fko%2Ftetris%2Fpromo%2Flinkprice%2F",
  "https://lpweb.kr/click.php?m=marshall&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.marshallheadphones.com%2F",
  "https://lpweb.kr/click.php?m=re4akor&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.raileurope.com%2F",
  "https://lpweb.kr/click.php?m=surfshark&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fsurfshark.com%2Fko%2Fpricing",
  "https://newtip.net/click.php?m=agoda&a=A100703639&l=0000",
  "https://newtip.net/click.php?m=dswellife&a=A100703639&l=0000",
  "https://newtip.net/click.php?m=hotelskr&a=A100703639&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.hotels.com%2Flp%2Fb%2Fsummer26lp",
  "https://newtip.net/click.php?m=kkday&a=A100703639&l=9999&tu=https%3A%2F%2Fwww.kkday.com%2Fko%2Fproduct%2Fproductlist",
  "https://newtip.net/click.php?m=qtoon&a=A100703639&l=0000",
  "https://newtip.net/click.php?m=refurlab&a=A100703639&l=0000",
  "https://www.gamsgo.com/accounts/claude/partner/rQT9a",
  "https://www.gamsgo.com/accounts/netflix/partner/rQT9a",
  "https://www.gamsgo.com/details/adobe1/partner/rQT9a",
  "https://www.gamsgo.com/details/cannva/partner/rQT9a",
  "https://www.gamsgo.com/details/capcut/partner/rQT9a",
  "https://www.gamsgo.com/details/chatgpt/partner/rQT9a",
  "https://www.gamsgo.com/details/disneyplus/partner/rQT9a",
  "https://www.gamsgo.com/details/duolingo/partner/rQT9a",
  "https://www.gamsgo.com/details/gemini/partner/rQT9a",
  "https://www.gamsgo.com/details/genspark/partner/rQT9a",
  "https://www.gamsgo.com/details/midjourney_official/partner/rQT9a",
  "https://www.gamsgo.com/details/spotify/partner/rQT9a",
  "https://www.gamsgo.com/details/suno/partner/rQT9a",
  "https://www.gamsgo.com/details/tving/partner/rQT9a",
  "https://www.gamsgo.com/details/youtube/partner/rQT9a",
  "https://www.gamsgo.com/partner/rQT9a",
  "https://www.trip.com/t/B6KdOPw6vW2"
]);

export function safeAffiliateUrl(value: unknown): string | null {
    if (typeof value !== 'string') return null;
    try {
        const url = new URL(value);
        return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password && verifiedAffiliateUrls.has(url.href) ? url.href : null;
    } catch { return null; }
}

export function hasCouponCode(code?: string | null) {
    return !!code?.trim() && !['NO_CODE_REQUIRED', '없음', '코드 필요없음'].includes(code.trim()) && !/자동\s*적용|코드\s*(불필요|필요\s*없음)|본문\s*참고|금액별\s*상이/.test(code);
}

/** Validate before publishing, using the same destination policy as public buttons. */
export function assertCouponPublishable(coupon: { status?: string | null; condition?: string | null; affiliate_url?: string | null; affiliateUrl?: string | null }) {
    if (coupon.status !== 'published') return;
    let url = coupon.affiliate_url || coupon.affiliateUrl || '';
    try {
        const parsed = JSON.parse(coupon.condition || '');
        if (typeof parsed?.url === 'string' && parsed.url) url = parsed.url;
    } catch { /* Plain text conditions are supported. */ }
    if (!safeAffiliateUrl(url)) {
        throw new Error('게시 검수 실패: 제휴 링크가 없거나 사이트 허용 목록에 없습니다. 링크 등록·배포 후 다시 게시하세요. 현재 상태에서는 구매 버튼이 비활성화됩니다.');
    }
}

/** Internal navigation is allowed; unknown external references remain plain text. */
export function safeNavigationUrl(value: unknown): string | null {
    if (typeof value !== 'string' || /[\\\u0000-\u0020\u007f]/.test(value)) return null;
    try {
        const url = new URL(value, 'https://coupontalk.kr');
        if (url.origin === 'https://coupontalk.kr' && !url.username && !url.password) {
            // An embedded image URL is not a coupon route, even after encoding.
            const path = decodeURIComponent(url.pathname);
            if (/[<>]/.test(path) || /\/coupon\/.*https?:/i.test(path)) return null;
            return url.pathname + url.search + url.hash;
        }
        return safeAffiliateUrl(value);
    } catch { return null; }
}
