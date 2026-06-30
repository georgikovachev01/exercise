import { faker } from "@faker-js/faker";

export interface PartnerData {
  companyName: string;
  type: string;
  serviceType: string;
  subscriptionPlan: string;
  address: string;
  phone: string;
  contactPerson: string;
  description: string;
}

export const createPartnerData = (): PartnerData => {
  const stamp = `${Date.now()}-${faker.string.alphanumeric(4).toLowerCase()}`;

  return {
    companyName: `QA Partner ${stamp}`,
    type: "Service",
    serviceType: "Шлайфане на глава",
    subscriptionPlan: "Automation Subscription Tier 65730",
    address: "Sofia, Bulgaria",
    phone: `+35988${faker.string.numeric(6)}`,
    contactPerson: `QA Contact ${faker.string.alphanumeric(5)}`,
    description: `Automation description ${stamp}`,
  };
};

export const createUpdatedPartnerData = (source: PartnerData): PartnerData => ({
  ...source,
  companyName: `${source.companyName} Updated`,
  phone: `${source.phone.slice(0, -1)}${source.phone.endsWith("0") ? "1" : "0"}`,
  contactPerson: `${source.contactPerson} Updated`,
  description: `${source.description} Updated`,
});
