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
      <Button
        component="a"
        className="pf-v6-u-mr-sm"
        href={getSupportCaseURL(product, cluster?.openshift_version, cluster?.external_id)}
        target="_blank"
        rel="noopener noreferrer"
        variant="secondary"
        data-testid="support-case-btn"
      >
        Open support case
      </Button>
      {!isRestricted && (
        <Button
          component="a"
          href={getViewSupportCasesURL(product)}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          data-testid="view-support-cases-btn"
        >
          View support cases
        </Button>
      )}
    </>
  );
};

export default SupportCasesCard;
