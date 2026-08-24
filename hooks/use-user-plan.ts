import { create } from 'zustand';

export type UserPlan = 'starter' | 'growth' | 'enterprise';

interface UserPlanStore {
  plan: UserPlan;
  setPlan: (plan: UserPlan) => void;
}

export const useUserPlanStore = create<UserPlanStore>((set) => ({
  plan: 'enterprise', // Default to enterprise for development
  setPlan: (plan) => set({ plan }),
}));

export const useUserPlan = () => {
  const plan = useUserPlanStore((state) => state.plan);
  const setPlan = useUserPlanStore((state) => state.setPlan);

  const isStarter = plan === 'starter';
  const isGrowth = plan === 'growth';
  const isEnterprise = plan === 'enterprise';

  return {
    plan,
    setPlan,
    isStarter,
    isGrowth,
    isEnterprise,
    canSeeFullDetails: isGrowth || isEnterprise,
  };
};
