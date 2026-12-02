import supportLinks from '~/common/supportLinks.mjs';
import { isRestrictedEnv, SUPPORT_CASE_URL } from '~/restrictedEnv';

const productMap: { [index: string]: string } = {
  OSD: 'OpenShift Dedicated',
  ROSA: 'Red Hat OpenShift Service on AWS',
  'ROSA-HyperShift': 'Red Hat OpenShift Service on AWS',
  ARO: 'OpenShift Managed (Azure)',
  OCP: 'OpenShift Container Platform',
};

const getSupportCaseURL = (product?: string, version?: string, clusterUUID?: string) => {
  if (isRestrictedEnv()) {
    return SUPPORT_CASE_URL;
  }

  const productName = product ? productMap[product] : '';

  return `${supportLinks.SUPPORT_CASE_NEW_WITH_ISSUE}?clusterId=${clusterUUID}&caseCreate=true&product=${encodeURIComponent(
    productName,
  )}&version=${product !== 'OCP' ? encodeURIComponent(productName) : version}`;
};

const getViewSupportCasesURL = (product?: string): string => {
  if (isRestrictedEnv()) {
    return SUPPORT_CASE_URL;
  }
  const productName = product ? productMap[product] : undefined;
  if (!productName) {
    return `${supportLinks.SUPPORT_CASE_LIST}?searchType=basic`;
  }
  const query = `( ( productName: "${productName}" ) ) orderBy lastModifiedDate desc`;
  return `${supportLinks.SUPPORT_CASE_LIST}?query=${encodeURIComponent(query)}&searchType=basic`;
};

export { getSupportCaseURL, getViewSupportCasesURL };
