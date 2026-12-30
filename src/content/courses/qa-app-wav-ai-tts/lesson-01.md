---
number: 1
title: 앱 음원은 WAV인가요? AI 음성도 WAV로 만들 수 있나요?
subtitle: 자막과 소리만 나오는 콘텐츠는 대부분 WAV 24비트, AI TTS에서도 WAV 선택 가능
goal: 자막과 소리만 나오는 콘텐츠는 대부분 WAV이고 약 90%가 24비트입니다. AI TTS에서도 WAV를 선택할 수 있습니다. 다만 팝송과 영상 속 음성은 AAC 손실 음원으로 바뀝니다.
minutes: 5
part: 질의응답
---

**짧은 답:** 자막과 소리만 나오는 콘텐츠는 대부분 WAV이고 약 90%가 24비트입니다. AI TTS에서도 WAV를 선택할 수 있습니다. 다만 팝송과 영상 속 음성은 AAC 손실 음원으로 바뀝니다.

**답변 요지**
- 팝송과 영상 속 음성은 AAC로 바뀝니다. 특히 사람이 움직이는 영상은 보기 좋지만 소리는 AAC 음질입니다. 팝송도 스트리밍에서는 대체로 AAC·MP3로 유통됩니다.
- 자막과 소리만 나오는 콘텐츠는 대부분 WAV이며, 약 90%가 24비트라고 설명했습니다.
- AI TTS에서도 WAV를 선택할 수 있습니다. 사용 도구로 ElevenLabs, Typecast, Google TTS, Microsoft Azure TTS 등이 언급됐고, 24비트 지원 때문에 Azure TTS를 많이 썼다고 했습니다.
- 같은 음악도 MP3, 무손실 16비트, 무손실 24비트에 따라 가격이 다르다는 예도 들었습니다.

### 24비트는 무엇이고, 용량은 얼마나 될까요?

비트 수는 소리를 담는 눈금의 정밀도입니다. **24비트**는 16비트보다 소리의 작은 결을 더 촘촘하게 담습니다. 같은 3분 곡이라도 형식에 따라 파일 크기가 이렇게 다릅니다.

| 형식 | 3분 곡 기준 용량 |
|---|---|
| WAV | 30~50MB |
| FLAC 16bit | 20~30MB |
| FLAC 24bit | 40~60MB+ |
| ALAC | 20~30MB |
| MP3 · AAC | 3~7MB |

음원별 가격·용량 표는 [2강 대충영어 — 음원별 1곡 판매 가격표](/lectures/jaksim-special/lesson-02#audio-price-table)에서 한눈에 볼 수 있습니다.

**AI TTS에서 WAV를 고르는 법** — 도구의 출력 형식(Format) 선택에서 **WAV**를 고르고, 가능하면 **24비트**를 선택하세요. ElevenLabs·Typecast·Google TTS·Microsoft Azure TTS 같은 도구의 출력 형식에서 WAV를 지원하며, 24비트 지원 때문에 Azure TTS를 많이 썼다고 했습니다.

<div data-widget="jaksim-cta"></div>

## 관련 질의응답

- [무손실 음원 듣는 방법과 장비 — 이어폰·책상용 스피커·휴대용 스피커](/lectures/qa-lossless-how-to-listen)
- [같은 배속인데 음원마다 체감 속도가 다른 이유는 무엇인가요?](/lectures/qa-speed-feels-different)

- [질의응답 코너 전체 보기](/qa)
- [작심 3개월 과정 특강 강좌로 돌아가기](/lectures/jaksim-special)
- [특강 질문·답변 목차(5강) 보기](/lectures/jaksim-special/lesson-05)
