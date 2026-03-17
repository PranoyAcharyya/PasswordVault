import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getVault, addVault, deleteVault,updateVault } from "../valut/vaultApi";

export const useVault = (userId) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["vault", userId],
    queryFn: () => getVault(userId),
  });

  const addMutation = useMutation({
    mutationFn: addVault,
    onSuccess: () => {
      queryClient.invalidateQueries(["vault", userId]);
    },
  });

  const updateMutation = useMutation({
  mutationFn: updateVault,
  onSuccess: () => {
    queryClient.invalidateQueries(["vault", userId]);
  },
});

  const deleteMutation = useMutation({
    mutationFn: deleteVault,
    onSuccess: () => {
      queryClient.invalidateQueries(["vault", userId]);
    },
  });

  return {
    ...query,
    addVault: addMutation.mutateAsync,
    deleteVault: deleteMutation.mutate,
    updateVault: updateMutation.mutate,
  };
};