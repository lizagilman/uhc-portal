import { isRestrictedEnv } from '~/restrictedEnv';

import { getSupportCaseURL, getViewSupportCasesURL } from '../SupportCasesCardHelper';

jest.mock('~/restrictedEnv', () => ({
  isRestrictedEnv: jest.fn(),
  SUPPORT_CASE_URL: 'SUPPORT_CASE_URL_VALUE',
}));

const isRestrictedEnvMock = isRestrictedEnv as jest.Mock;

describe('getSupportCaseURL', () => {
  it('returns correct URL for non-restricted environment', () => {
    isRestrictedEnvMock.mockReturnValue(false);
    const product = 'OSD';
    const version = 'v1.0';
    const clusterUUID = '12345';
    const expectedURL =
      'https://access.redhat.com/support/cases/#/case/new/open-case/describe-issue?clusterId=12345&caseCreate=true&product=OpenShift%20Dedicated&version=OpenShift%20Dedicated';
    expect(getSupportCaseURL(product, version, clusterUUID)).toBe(expectedURL);
  });

  it('returns correct URL for non-restricted environment and non-existing product', () => {
    isRestrictedEnvMock.mockReturnValue(false);
    const product = 'whatever';
    const version = 'v1.0';
    const clusterUUID = '12345';
    const expectedURL =
      'https://access.redhat.com/support/cases/#/case/new/open-case/describe-issue?clusterId=12345&caseCreate=true&product=undefined&version=undefined';
    expect(getSupportCaseURL(product, version, clusterUUID)).toBe(expectedURL);
  });

  it('returns SUPPORT_CASE_URL for restricted environment', () => {
    isRestrictedEnvMock.mockReturnValue(true);
    expect(getSupportCaseURL('OSD', 'v1.0', '12345')).toBe('SUPPORT_CASE_URL_VALUE');
  });
});

describe('getViewSupportCasesURL', () => {
  beforeEach(() => {
    isRestrictedEnvMock.mockReturnValue(false);
  });

  it('returns a URL with the ROSA product filter for ROSA clusters', () => {
    const url = getViewSupportCasesURL('ROSA');
    expect(url).toContain('access.redhat.com/support/cases/#/case/list');
    expect(url).toContain('Red%20Hat%20OpenShift%20Service%20on%20AWS');
    expect(url).toContain('searchType=basic');
  });

  it('returns a URL with the ROSA product filter for ROSA HyperShift clusters', () => {
    const url = getViewSupportCasesURL('ROSA-HyperShift');
    expect(url).toContain('Red%20Hat%20OpenShift%20Service%20on%20AWS');
  });

  it('returns a URL with the OSD product filter for OSD clusters', () => {
    const url = getViewSupportCasesURL('OSD');
    expect(url).toContain('OpenShift%20Dedicated');
  });

  it('returns a URL with the ARO product filter for ARO clusters', () => {
    const url = getViewSupportCasesURL('ARO');
    expect(url).toContain('OpenShift%20Managed%20(Azure)');
  });

  it('returns a URL with the OCP product filter for OCP clusters', () => {
    const url = getViewSupportCasesURL('OCP');
    expect(url).toContain('OpenShift%20Container%20Platform');
  });

  it('returns the base list URL without a product filter for unknown product types', () => {
    const url = getViewSupportCasesURL('whatever');
    expect(url).toBe('https://access.redhat.com/support/cases/#/case/list?searchType=basic');
  });

  it('returns the base list URL without a product filter when product is undefined', () => {
    const url = getViewSupportCasesURL(undefined);
    expect(url).toBe('https://access.redhat.com/support/cases/#/case/list?searchType=basic');
  });

  it('returns SUPPORT_CASE_URL in restricted environment', () => {
    isRestrictedEnvMock.mockReturnValue(true);
    expect(getViewSupportCasesURL('ROSA')).toBe('SUPPORT_CASE_URL_VALUE');
  });
});
