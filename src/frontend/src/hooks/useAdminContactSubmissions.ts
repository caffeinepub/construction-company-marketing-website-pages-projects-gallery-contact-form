import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { ContactSubmission } from '@/backend';

export function useListContactSubmissions() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ContactSubmission[]>({
    queryKey: ['contactSubmissions'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.listContactSubmissions();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

export function useGetContactSubmission(id: bigint | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ContactSubmission>({
    queryKey: ['contactSubmission', id?.toString()],
    queryFn: async () => {
      if (!actor || !id) throw new Error('Actor or ID not available');
      return actor.getContactSubmission(id);
    },
    enabled: !!actor && !actorFetching && id !== null,
    retry: false,
  });
}
