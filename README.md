# JARVIS for iPhone 12 Pro

A blue sci-fi themed installable web-app starter with voice output and a microphone interface.

## Important limitations
- The interface and spoken responses work in-browser.
- iOS Safari support for browser speech recognition varies. If the microphone recognition API is unavailable, use the iPhone keyboard microphone (dictation) and tap Send.
- The AI brain is **not connected yet**. Do not put an AI provider secret/API key in `app.js` or any browser file. Set up a private HTTPS backend that accepts `POST {"message":"..."}` and returns `{"reply":"..."}`, then set `AI_ENDPOINT` in `app.js` to that endpoint.
- An installable PWA must be served over HTTPS. Opening `index.html` as a local file is not enough.

## Publish and install
1. Upload the contents of this folder to an HTTPS static host (for example, a hosting service that gives you an HTTPS website).
2. Open the published URL in Safari on your iPhone.
3. Tap Share, then **Add to Home Screen**. Open JARVIS from the new Home Screen icon.

The app shell is cached for offline opening after the first successful visit. AI requests require internet access and a configured backend.
