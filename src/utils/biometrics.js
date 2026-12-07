import ReactNativeBiometrics from 'react-native-biometrics';

const rnb = new ReactNativeBiometrics();

// True if the phone has a fingerprint/face sensor AND the user has enrolled one in system settings.
export async function isBioAvailable() {
  try {
    const {available} = await rnb.isSensorAvailable();
    return !!available;
  } catch (e) {
    return false;
  }
}

// Shows the system fingerprint/face prompt. Resolves true only on success.
export async function promptBio(message = 'Unlock Expense Tracker') {
  try {
    const {success} = await rnb.simplePrompt({promptMessage: message, cancelButtonText: 'Use PIN'});
    return !!success;
  } catch (e) {
    return false;
  }
}