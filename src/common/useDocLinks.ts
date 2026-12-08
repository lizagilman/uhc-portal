import docLinks from './docLinks.mjs';
import { NEW_DOCS_CMS } from '~/queries/featureGates/featureConstants';
import { useFeatureGate } from '~/queries/featureGates/useFetchFeatureGate';

const ROSA_DOCS_BASE =
  'https://docs.redhat.com/en/documentation/red_hat_openshift_service_on_aws/4/html';
const NEW_ROSA_DOCS_BASE =
  'https://docs.redhat.com/en/documentation/red_hat_openshift_service_on_aws/current';

export const useDocLinks = (): typeof docLinks => {
  const isNewDocsCmsEnabled = useFeatureGate(NEW_DOCS_CMS);

  if (!isNewDocsCmsEnabled) {
    return docLinks;
  }

  return Object.fromEntries(
    Object.entries(docLinks).map(([key, url]) => [
      key,
      url.replace(ROSA_DOCS_BASE, NEW_ROSA_DOCS_BASE),
    ]),
  ) as typeof docLinks;
};
