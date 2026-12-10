import { businessInfo } from '../data/businessInfo';

const COUNTRY_CODE = '91'; // India

/**
 * wa.me needs the number in full international format with no "+" or spaces,
 * e.g. 918401742763. A bare 10-digit Indian number gets the country code added.
 */
function toWhatsAppNumber(raw) {
  let digits = String(raw ?? '').replace(/\D/g, '');
  digits = digits.replace(/^0+/, '');
  if (digits.length === 10) digits = COUNTRY_CODE + digits;
  return digits;
}

/**
 * Builds a direct WhatsApp click-to-chat URL with cleanly formatted text.
 * @param {string} text - Message body
 * @returns {string} WhatsApp URL
 */
export function buildWhatsAppLink(text) {
  const number = toWhatsAppNumber(businessInfo.whatsappNumber);
  const encodedText = encodeURIComponent(text.trim());
  return `https://wa.me/${number}?text=${encodedText}`;
}

/**
 * Generates WhatsApp URL for a specific service (Services Section).
 * @param {string} serviceName - Human-readable service name
 * @returns {string} WhatsApp URL with pre-filled message
 */
export function getServiceInquiryUrl(serviceName) {
  const text = `Hello, I am interested in your ${serviceName}. Could you please share more details, pricing and availability?`;
  return buildWhatsAppLink(text);
}

/**
 * Generates WhatsApp URL for a specific division
 */
export function getDivisionInquiryUrl(divisionName) {
  const text = [
    `*DIVISION INQUIRY - ${divisionName?.toUpperCase()}*`,
    `----------------------------------------`,
    `Hello Al Falah Hardware team,`,
    `I am interested in your *${divisionName}* product range and solutions.`,
    `Please connect with me for technical catalogue, site requirement discussion, and pricing.`
  ].join('\n');

  return buildWhatsAppLink(text);
}
