import React from 'react';

import { GridItem, Title } from '@patternfly/react-core';

import { useDocLinks } from '~/common/useDocLinks';
import PopoverHint from '~/components/common/PopoverHint';

import { capacityReservationHint } from './components/EditMachinePoolModal/fields/CapacityReservationField';
import { getCapacityPreferenceLabel } from './machinePoolsHelper';

const MachinePoolCapacityReservationDetail = ({
  capacityReservationId,
  capacityReservationPreference,
}: {
  capacityReservationId: string | undefined;
  capacityReservationPreference: string | undefined;
}) => {
  const docLinks = useDocLinks();
  return (
    <>
      <Title headingLevel="h4" className="pf-v6-u-mb-sm pf-v6-u-mt-lg">
        Capacity Reservation{' '}
        <PopoverHint
          buttonAriaLabel="Capacity reservation information"
          hint={capacityReservationHint(false, false, docLinks)}
        />
      </Title>
      <GridItem className="capacity_reservation">
        Reservation Preference:{' '}
        {getCapacityPreferenceLabel(capacityReservationPreference, capacityReservationId)}
      </GridItem>
      <GridItem className="capacity_reservation">
        Reservation Id: {capacityReservationId || 'N/A'}
      </GridItem>
    </>
  );
};
export default MachinePoolCapacityReservationDetail;
