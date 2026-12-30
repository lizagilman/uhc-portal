import { useQuery } from '@tanstack/react-query';

import config from '~/config';
import apiRequest from '~/services/apiRequest';
import type { SeaplaneCluster } from '~/components/clusters/SeaplaneClusterDetails/types';

// Set SEAPLANE_CALLER_ARN env var before starting the dev server.
// TODO: replace with ARN fetched from the Platform API once ARN association endpoint is available.
const callerArn = SEAPLANE_CALLER_ARN;

export const useSeaplaneCluster = (id: string) =>
  useQuery({
    queryKey: ['seaplaneCluster', id],
    queryFn: async () => {
      const response = await apiRequest.get<SeaplaneCluster>(`/prod/sso/api/v0/clusters/${id}`, {
        headers: { 'X-Amz-Caller-Arn': callerArn },
      });
      return response.data;
    },
    enabled: Boolean(id) && (config.envOverride === 'mockdata' || Boolean(callerArn)),
  });
