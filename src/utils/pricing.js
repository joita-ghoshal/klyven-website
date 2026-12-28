import { PLAN_GROUPS } from '../data/pricing.js';
import formatCurrency from './formatCurrency.js';

/** Builds the formatted view-model for one confirmed plan group. */
export function getGroupPricing(groupId) {
  const group = PLAN_GROUPS[groupId];
  if (!group) return null;

  const period = group.renewalPeriod ?? 'year';

  return {
    groupId: group.id,
    groupName: group.name,
    badge: group.badge,
    summary: group.summary,
    plans: group.plans.map((plan) => ({
      ...plan,
      priceLabel: formatCurrency(plan.price),
    })),
    renewal: group.renewal,
    renewalAmountLabel: `${formatCurrency(group.renewal)}/${period}`,
    renewalLine: `Renewal: ${formatCurrency(group.renewal)}/${period}`,
  };
}

/**
 * Pricing for a product object — reads only `product.pricingCategory`, so the
 * Products page and Pricing page can never disagree.
 */
export function getProductPricing(product) {
  if (!product) return null;
  return getGroupPricing(product.pricingCategory);
}
