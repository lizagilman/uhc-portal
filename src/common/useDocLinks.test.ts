import docLinks from './docLinks.mjs';
import { NEW_DOCS_CMS } from '~/queries/featureGates/featureConstants';
import { mockUseFeatureGate, renderHook } from '~/testUtils';

import { useDocLinks } from './useDocLinks';

describe('useDocLinks', () => {
  it('returns the original docLinks when new docs CMS feature is disabled', () => {
    mockUseFeatureGate([[NEW_DOCS_CMS, false]]);

    const { result } = renderHook(() => useDocLinks());

    expect(result.current).toBe(docLinks);
  });

  it('replaces ROSA docs base URL when new docs CMS feature is enabled', () => {
    mockUseFeatureGate([[NEW_DOCS_CMS, true]]);

    const { result } = renderHook(() => useDocLinks());

    expect(result.current.ROSA_UNDERSTANDING_IDENTITY_PROVIDER).toContain(
      'https://docs.redhat.com/en/documentation/red_hat_openshift_service_on_aws/current',
    );
    expect(result.current.ROSA_UNDERSTANDING_IDENTITY_PROVIDER).not.toContain('/4/html');
  });

  it('leaves non-ROSA URLs unchanged when new docs CMS feature is enabled', () => {
    mockUseFeatureGate([[NEW_DOCS_CMS, true]]);

    const { result } = renderHook(() => useDocLinks());

    expect(result.current.OSD_DEDICATED_ADMIN_ROLE).toBe(docLinks.OSD_DEDICATED_ADMIN_ROLE);
    expect(result.current.AWS_CLI).toBe(docLinks.AWS_CLI);
  });
});
