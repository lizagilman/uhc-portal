import React from 'react';

import { Button } from '@patternfly/react-core';

import { normalizedProducts } from '~/common/subscriptionTypes';
import { isRestrictedEnv } from '~/restrictedEnv';
import { AugmentedCluster } from '~/types/types';

import { getSupportCaseURL, getViewSupportCasesURL } from './SupportCasesCardHelper';

type SupportCasesCardProps = {
  isDisabled?: boolean;
  cluster: AugmentedCluster;
};

const SupportCasesCard = ({ isDisabled = false, cluster }: SupportCasesCardProps) => {
  const product = cluster?.subscription?.plan?.type;
  const isRestricted = isRestrictedEnv();
  const showButtons = product !== normalizedProducts.OSDTrial && !isDisabled;

  if (!showButtons) {
    return null;
  }

  return (
    <>
      <a
        className="pf-v6-u-mr-sm"
        href={getSupportCaseURL(product, cluster?.openshift_version, cluster?.external_id)}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="support-case-btn"
      >
        <Button variant="secondary">Open support case</Button>
      </a>
      {!isRestricted && (
        <a
          href={getViewSupportCasesURL(product)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="view-support-cases-btn"
        >
          <Button variant="secondary">View support cases</Button>
        </a>
      )}
    </>
  );
};

export default SupportCasesCard;
