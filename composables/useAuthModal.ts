// Composable for managing authentication modal state
export const useAuthModal = () => {
  const showAuthModal = ref(false);

  // Show auth modal
  const showAuth = () => {
    showAuthModal.value = true;
  };

  // Hide auth modal
  const hideAuth = () => {
    showAuthModal.value = false;
  };

  // Handle authentication success
  const handleAuthSuccess = () => {
    showAuthModal.value = false;
    // Redirect will be handled by the callback page or middleware
  };

  return {
    showAuthModal: readonly(showAuthModal),
    showAuth,
    hideAuth,
    handleAuthSuccess,
  };
};
