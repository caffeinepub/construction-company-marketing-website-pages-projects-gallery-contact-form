import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { ServiceType } from '@/backend';

interface SubmitContactFormParams {
  name: string;
  email: string;
  phone: string;
  serviceRequested: ServiceType;
  message: string;
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: SubmitContactFormParams) => {
      if (!actor) throw new Error('Actor not available');
      
      return actor.submitContactForm(
        params.name,
        params.email,
        params.phone,
        params.serviceRequested,
        params.message
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contactSubmissions'] });
    },
  });
}
