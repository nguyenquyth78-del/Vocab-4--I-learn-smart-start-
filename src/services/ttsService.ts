export function speak(text: string) {
  if ('speechSynthesis' in window) {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9; // Slightly slower for children
    utterance.pitch = 1.1; // Slightly higher/friendlier pitch
    
    window.speechSynthesis.speak(utterance);
  } else {
    console.warn("TTS not supported in this browser.");
  }
}
