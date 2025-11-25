import { StyleSheet } from 'react-native';

export const Theme = {
  colors: {
    background: '#121212',
    surface: '#1E1E1E',
    primary: '#BB86FC', // Violet
    secondary: '#03DAC6', // Teal
    error: '#CF6679',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    border: '#333333',
    backdrop: 'rgba(0, 0, 0, 0.5)',
  },
  spacing: {
    small: 8,
    medium: 16,
    large: 24,
    xlarge: 32,
  },
  borderRadius: {
    small: 4,
    medium: 8,
    large: 16,
  },
  typography: {
    header: {
      fontSize: 24,
      fontWeight: 'bold' as const,
      color: '#FFFFFF',
    },
    subHeader: {
      fontSize: 18,
      fontWeight: '600' as const,
      color: '#B0B0B0',
    },
    body: {
      fontSize: 16,
      color: '#FFFFFF',
    },
    label: {
      fontSize: 14,
      color: '#B0B0B0',
      marginBottom: 4,
    },
  },
};

export const CommonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    padding: Theme.spacing.medium,
  },
  centeredContainer: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Theme.spacing.medium,
  },
  input: {
    backgroundColor: Theme.colors.surface,
    color: Theme.colors.text,
    padding: Theme.spacing.medium,
    borderRadius: Theme.borderRadius.medium,
    marginBottom: Theme.spacing.medium,
    fontSize: 16,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  button: {
    backgroundColor: Theme.colors.primary,
    padding: Theme.spacing.medium,
    borderRadius: Theme.borderRadius.medium,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Theme.spacing.small,
  },
  buttonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Theme.colors.primary,
  },
  secondaryButtonText: {
    color: Theme.colors.primary,
  },
  card: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.large,
    padding: Theme.spacing.medium,
    marginBottom: Theme.spacing.medium,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  errorText: {
    color: Theme.colors.error,
    fontSize: 14,
    marginBottom: Theme.spacing.small,
  },
});
