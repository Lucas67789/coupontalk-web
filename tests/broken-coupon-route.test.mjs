import test from 'node:test';
import assert from 'node:assert/strict';
import { brokenCouponDestination } from '../src/lib/broken-coupon-route.ts';
import { safeNavigationUrl } from '../src/lib/affiliate.ts';

test('legacy nested URLs recover to their store without accepting external destinations', () => {
    for (const path of ['/store/gamsgo/coupon/https://coupontalk.kr/store/gamsgo/coupon/broken', '/store/gamsgo/coupon/https:/coupontalk.kr/store/gamsgo/coupon/broken']) {
        assert.equal(brokenCouponDestination(path), '/store/gamsgo');
        assert.equal(safeNavigationUrl(path), null);
    }
    const lotte='/store/%EB%A1%AF%EB%8D%B0%EC%98%A8/coupon/%3Chttps:/coupontalk.kr/coupon-images/thumbnails/full-refresh-20261031/lotteon-v1.webp%3E';
    assert.equal(brokenCouponDestination(lotte), '/store/%EB%A1%AF%EB%8D%B0%EC%98%A8');
    assert.equal(safeNavigationUrl(lotte), null);
    for (const path of ['/store/gamsgo', '/store/gamsgo/coupon/coupon-1796060000015-gamsgo-wavve-discount', '/store/shokz', '/store/gamsgo/coupon/https://evil.example/x', '/store/%invalid']) assert.equal(brokenCouponDestination(path), null);
});
