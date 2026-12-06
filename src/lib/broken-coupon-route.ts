/** Recover legacy crawler URLs only; never redirect real coupon IDs. */
export function brokenCouponDestination(pathname: string): string | null {
    let path: string;
    try { path = decodeURIComponent(pathname); } catch { return null; }
    if (/^\/store\/gamsgo\/coupon\/https?:\/+coupontalk\.kr\/store\/gamsgo\/coupon\//i.test(path)) return '/store/gamsgo';
    if (/^\/store\/롯데온\/coupon\/<https?:\/+coupontalk\.kr\/coupon-images\//i.test(path)) return '/store/%EB%A1%AF%EB%8D%B0%EC%98%A8';
    return null;
}
