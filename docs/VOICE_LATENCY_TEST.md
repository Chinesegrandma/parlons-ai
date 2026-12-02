# Voice latency test branch

Base: dev at 514a2af. This branch is an isolated test candidate, not a production deployment.

## Implemented

- /chat returns the committed session snapshot; new frontends no longer wait for a separate history GET. Old API/demo fallback remains.
- Live provider requests reuse an HTTP connection pool owned by FastAPI lifespan. Mock transports remain isolated.
- Automatic end-of-turn detection preserves 1400 ms for short or hesitant learners and uses 1100 ms for longer fluent turns without a long intra-turn pause.
- The authenticated, quota-limited /speech/synthesize endpoint supports ?stream=true with ElevenLabs' audio streaming endpoint. Supported browsers append MP3 chunks through MediaSource; unsupported browsers use the existing buffered audio request. Mock mode returns a local tone, not real speech.
- Continuous conversation supports a button to interrupt playback and resume listening. This is explicit interruption, not open-microphone full duplex.
- Numeric stage timings are logged without transcripts, API credentials or audio. Browser DevTools console: [Parlons latency] stt_ms, chat_ms, tts_to_play_ms. Server console: provider_call, chat_total, tts_first_chunk. These metrics are per-stage; tts_to_play_ms is not a measurement of actual speaker output.

## Still unchanged

STT uploads after recording stops. The LLM still returns complete validated JSON; guided feedback and its bounded repairs remain synchronous. No Mistral integration, extra paid requests, new provider keys or schema migration. No claim of end-to-end latency improvement until measured.

## Test locally

From a clean checkout of perf/voice-latency-test, run `python3 scripts/run_local.py` (Windows: `python scripts/run_local.py`) for offline mock checks. Run `python3 scripts/run_local.py --real` only with your own existing provider credentials and after approving paid calls. Do not copy API keys into the repository. No existing environment files need replacing.

Compare the same French utterances in dev and this branch in the same browser and network. Test Chromium first; Safari may use buffered playback. Check the browser console's latency timings and record the time from the end of speech until you hear the response, separately for guided and continuous conversation. Try a short sentence, a longer fluent turn, a hesitant utterance, incorrect grammar, English explanations, 0.8x playback, interruption, replay, and switching sessions. Confirm saved corrections and transcripts are unchanged. If audio fails, switch browser or return to dev; do not retry repeatedly against paid providers.

Offline regression commands: `cd backend && python -m pytest -q`; `cd frontend && npm run typecheck && npm test && npm run lint`. CI runs on PRs targeting dev. Real browser and provider verification remain required.
