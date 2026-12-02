import * as React from 'react';

import { normalizedProducts } from '~/common/subscriptionTypes';
import { defaultClusterFromSubscription } from '~/components/clusters/common/__tests__/defaultClusterFromSubscription.fixtures';
import { isRestrictedEnv } from '~/restrictedEnv';
import { checkAccessibility, render, screen } from '~/testUtils';
import { AugmentedCluster } from '~/types/types';

import SupportCasesCard from '../SupportCasesCard';

jest.mock('~/restrictedEnv', () => ({
  isRestrictedEnv: jest.fn(),
  SUPPORT_CASE_URL: 'SUPPORT_CASE_URL_VALUE',
}));

const isRestrictedEnvMock = isRestrictedEnv as jest.Mock;

describe('<SupportCasesCard />', () => {
  const defaultProps = {
    cluster: defaultClusterFromSubscription,
  };

  describe('in default environment', () => {
    beforeEach(() => {
      jest.clearAllMocks();
      isRestrictedEnvMock.mockReturnValue(false);
    });

    it('is accessible', async () => {
      const { container } = render(<SupportCasesCard {...defaultProps} />);
      await checkAccessibility(container);
    });

    it('"Open support case" button links to Red Hat portal', () => {
      render(<SupportCasesCard {...defaultProps} />);
      expect(screen.getByTestId('support-case-btn')).toHaveAttribute(
        'href',
        expect.stringMatching(/access.redhat.com/),
      );
    });

    it('"View support cases" button links to Red Hat support case list', () => {
      render(<SupportCasesCard {...defaultProps} />);
      expect(screen.getByTestId('view-support-cases-btn')).toHaveAttribute(
        'href',
        expect.stringMatching(/access\.redhat\.com\/support\/cases\/#\/case\/list/),
      );
    });

    it('does not render anything for OSDTrial clusters', () => {
      const cluster = {
        ...defaultClusterFromSubscription,
        subscription: {
          ...defaultClusterFromSubscription.subscription,
          plan: { type: normalizedProducts.OSDTrial },
        },
      } as AugmentedCluster;
      render(<SupportCasesCard cluster={cluster} />);
      expect(screen.queryByTestId('support-case-btn')).not.toBeInTheDocument();
      expect(screen.queryByTestId('view-support-cases-btn')).not.toBeInTheDocument();
    });

    it('does not render anything when disabled', () => {
      render(<SupportCasesCard {...defaultProps} isDisabled />);
      expect(screen.queryByTestId('support-case-btn')).not.toBeInTheDocument();
      expect(screen.queryByTestId('view-support-cases-btn')).not.toBeInTheDocument();
    });
  });

  describe('in restricted environment', () => {
    beforeEach(() => {
      jest.clearAllMocks();
      isRestrictedEnvMock.mockReturnValue(true);
    });

    it('shows "Open support case" button linking to FedRAMP SNOW instance', () => {
      render(<SupportCasesCard {...defaultProps} />);
      expect(screen.getByTestId('support-case-btn')).toHaveAttribute(
        'href',
        'SUPPORT_CASE_URL_VALUE',
      );
    });

    it('does not show "View support cases" button', () => {
      render(<SupportCasesCard {...defaultProps} />);
      expect(screen.queryByTestId('view-support-cases-btn')).not.toBeInTheDocument();
    });
  });
});
