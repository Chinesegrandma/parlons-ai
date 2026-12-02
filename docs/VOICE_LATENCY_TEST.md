# Voice latency test branch

Base: dev at 514a2af. This branch is an isolated test candidate, not a production deployment.

## Implemented

- /chat returns the committed session snapshot; new frontends no longer wait for a separate history GET. Old API/demo fallback remains.
- Live provider requests reuse an HTTP connection pool owned by FastAPI lifespan. Mock transports remain isolated.
- Automatic end-of-turn detection preserves 1400 ms for short or hesitant learners and uses 1100 ms for longer fluent turns without a long intra-turn pause.
- The authenticated, quota-limited /speech/synthesize endpoint supports ?stream=true with ElevenLabs' audio streaming endpoint. Supported browsers append MP3 chunks through MediaSource; unsupported browsers use the existing buffered audio request. Mock mode returns a local tone, not real speech.
- Continuous conversation supports a button to interrupt playback and resume listening. This is explicit interruption, not open-microphone full duplex.
- Numeric stage timings are logged without transcripts, API credentials or audio. Browser DevTools console: [Parlons latency] stt_ms, chat_ms, tts_to_play_ms. Server console: provider_call, chat_total, tts_first_chunk. These metrics are per-stage; tts_to_play_ms is not a measurement of actual speaker output.

## Realtime pipeline (second iteration)

- Live mode uses ElevenLabs Scribe v2 Realtime over WebSocket with a server-issued, single-use token capped at 75 seconds. Audio is streamed only during the explicit microphone turn; interim captions appear in the chat. The final committed segments are saved as an immutable client-reported transcript (not independently verified by the server), and guided mode still allows editing before sending. The existing recorded audio is used as a fallback only if the realtime connection failed before any audio was sent; a failure after audio is sent requires an explicit retry. Provider retention policies still apply.
- GPT-4.1-mini streams its JSON reply field first. The frontend displays accumulated text as tokens arrive, then starts the existing streaming TTS when the complete French reply field arrives. Feedback generation and validation/repair can overlap with playback. The final saved session contains the validated correction; if feedback cannot be validated after a usable reply, the app saves that reply without unreliable corrections and surfaces an error.
- This is async relative to playback, not a durable standalone background correction worker. The next chat submission waits for the current turn to be committed. TTS starts at the end of the reply field, not after every individual token.
- Live capability flags are reported by /health. To compare or roll back, set PARLONS_REALTIME_STT=false and/or PARLONS_STREAM_CHAT=false in the backend environment, then restart. Mock mode never opens a real provider WebSocket.
- Streaming STT uses a different ElevenLabs model and may be charged at a different rate; no new API key or Mistral is required. Token creation is authenticated and counted against the existing provider call limits. Final transcript saving has a separate rate limit.
- Test short and hesitant utterances, multi-segment long turns, edited drafts, network interruption, streamed replies and delayed feedback. Browser support and real API key permissions must be verified. No paid calls have been made during development.

## Remaining limitations

No durable independent correction worker, no automatic full-duplex barge-in, no per-sentence TTS from partial LLM text, no claim of end-to-end latency improvement until measured. No Mistral integration or schema migration.

## Test locally

From a clean checkout of perf/voice-latency-test, run `python3 scripts/run_local.py` (Windows: `python scripts/run_local.py`) for offline mock checks. Run `python3 scripts/run_local.py --real` only with your own existing provider credentials and after approving paid calls. Do not copy API keys into the repository. No existing environment files need replacing.

Compare the same French utterances in dev and this branch in the same browser and network. Test Chromium first; Safari may use buffered playback. Check the browser console's latency timings and record the time from the end of speech until you hear the response, separately for guided and continuous conversation. Try a short sentence, a longer fluent turn, a hesitant utterance, incorrect grammar, English explanations, 0.8x playback, interruption, replay, and switching sessions. Confirm saved corrections and transcripts are unchanged. If audio fails, switch browser or return to dev; do not retry repeatedly against paid providers.

Offline regression commands: `cd backend && python -m pytest -q`; `cd frontend && npm run typecheck && npm test && npm run lint`. CI runs on PRs targeting dev. Real browser and provider verification remain required.
