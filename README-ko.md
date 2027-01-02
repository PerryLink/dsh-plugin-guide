# dsh-plugin-guide

**실행 전에 올바른 질문부터: DeepSeek Harness 플러그인의 ENTRY / FLOW / BOOST 3개 계층을 정리하고, 실제 판정은 전용 검사 도구에 위임합니다.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![DeepSeek Harness Web UI의 dsh-plugin-guide 플러그인 상세 화면 스크린샷](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*실제 스크린샷(2026-12-13, DSH `0.3.0-rc.1`): Plugins → Installed 상세 화면에서 `DSH Plugin Guide` 및 컴포넌트 상태 `1 total · 1 running` 표시.*

### 설치 후 첫 질문 예시

> `dsh-plugin-guide`로 `./my-plugin`을 검토해 주세요: 먼저 ENTRY 결론을 제시하고, FLOW / BOOST 중 어떤 계층이 `not-run`인지와 `0.4.1-alpha.1` 호환 포인트를 설명해 주세요.

## 소개

`dsh-plugin-guide`는 DeepSeek Harness 플러그인 및 확장 품질을 위한 커뮤니티 가이드 계층이자 온디맨드 에이전트 스킬입니다. `ENTRY`(인식 및 시작), `FLOW`(설치/설정/사용/업그레이드/제거 사용자 여정), `BOOST`(Cordis 모범 사례) 3계층 질문 지도와 호스트 버전 차이 및 증거 규율을 체계적으로 정리하고, 실제 적합성 검사는 `dsh-standards`로 라우팅합니다.

## 빠른 시작

1. DeepSeek Harness에 `dsh-plugin-guide`를 설치합니다:

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. 마운트 상태를 확인합니다:

```sh
# macOS / Linux
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide' -Context 0,2
```

3. 대화에서 스킬을 온디맨드로 호출해 대상 플러그인을 검토합니다:

```text
dsh-plugin-guide로 ./my-plugin을 검토해 주세요: 먼저 ENTRY 결론을 주고, 어떤 계층이 not-run인지 설명해 주세요.
```

## 핵심 기능

- **3계층 품질 지도**: `ENTRY`, `FLOW`, `BOOST` 세 트랙을 구분하며 `static` ≠ `runtime`, `recognized` ≠ `pass`, `not-run` ≠ `pass` 원칙을 명확히 합니다.
- **명확한 생태계 분업**: 이 패키지는 문서 가이드와 검사 라우팅을 담당합니다. 실행 총괄은 `dsh-standards`, 하위 규격 조항은 `dsh-plugin-spec`, 신규 프로젝트 스캐폴딩은 `dsh-plugin-start`(구 `dsh-primer`는 은퇴)가 담당합니다.
- **온디맨드 스킬 로딩**: `index.js`가 `SKILL.md`를 읽어 디렉터리형 `resourceBase`로 `dsh-plugin-guide` 스킬을 등록하므로 상시 시스템 프롬프트를 점유하지 않습니다.
- **제로 빌드 즉시 실행**: 별도 컴파일 단계가 없으며, 제거 시 Cordis effect를 통해 등록이 깔끔하게 철회됩니다.

## 동작 원리

![dsh-plugin-guide 조립 및 라우팅 흐름도](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml`이 `index.js`를 로드하고 `SKILL.md`의 YAML frontmatter를 제거한 뒤 `source: bundled`로 `ctx.skills`에 등록합니다. 스킬 본문의 상대 문서 링크(`docs/levels.md`, `docs/release-checklist.md` 등)는 디렉터리형 `resourceBase` 기준으로 해석되며, 실제 검사는 `npx dsh-standards` 또는 `dsh-levels` 실행을 안내합니다.

## 명령, 도구 및 인터페이스

| 진입점 | 유형 | 설명 |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | 에이전트 스킬 | 온디맨드로 로드되는 품질 지도, 호스트 버전 차이 및 검사 라우팅 스킬 |
| `docs/levels.md` | 가이드 문서 | ENTRY / FLOW / BOOST 3계층 역할을 한 페이지로 정리 |
| `docs/release-checklist.md` | 가이드 문서 | 플러그인 배포 전 자체 점검 체크리스트 |

## 설정

자세한 내용은 [docs/configuration.md](docs/configuration.md)를 참고하세요. 이 패키지는 Schemastery `Config`를 선언하지 않으며 어떠한 `config.*` 키도 읽지 않고, `cordis.patch.yml`의 `id`와 `name` 행만으로 마운트됩니다.

## 보안 경계, 권한 및 알려진 제한

- **선언된 권한**: `fs:read`만 사용(패키지 내 `SKILL.md` 및 `docs/` 읽기). 네트워크 요청 및 외부 명령 실행은 없습니다.
- **비공식 인증/순위 아님**: 이 패키지는 커뮤니티 가이드 및 검사 라우팅 계층이며 인증 발급, 점수 매기기, 순위 평가를 수행하지 않습니다. 최신 API 시그니처와 세부 사항은 DSH 내장 `dsh-doc`을 기준으로 합니다.

## 호환성

DSH `>=0.4.0-rc.1 <0.5.0-0`(호환 기준선 `dsh-v0.4.0-rc.1`, `0.4.1-alpha.1` 정렬 완료) · Node `^24.22.3 || >=26.13.1` · 런타임 의존성 없음 · 최근 검증 `dsh-v0.4.1-alpha.1`(2026-12-29)

## 확장 및 심화

- `dsh-standards`와 함께 ENTRY 정적 인식 또는 3계층 감사를 실행할 수 있습니다:

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## 자주 묻는 질문

- **기존 스캐폴딩과 `dsh-plugin-dev` CLI는 어디로 갔나요?** 신규 프로젝트 스캐폴딩은 `dsh-plugin-start`(구 `dsh-primer` 은퇴)로, 적합성 검사는 `dsh-standards`로 이전되었으며 이 패키지는 가이드 계층에 집중합니다.
- **설치하면 일반 대화 컨텍스트가 느려지나요?** 아니요. 스킬은 트리거되거나 명시적으로 호출될 때만 온디맨드로 로드됩니다.
- **왜 `not-run`을 `pass`로 표기하면 안 되나요?** 증거 규칙상 모든 `pass`에는 명령, 산출물, 환경, 날짜가 필요하며 실행되지 않은 계층은 반드시 `not-run`으로 유지해야 합니다.

## 생태계 및 상호운용성

`dsh-plugin-guide`는 PerryLink DSH 플러그인 제품군에 속하며 `dsh-standards`, `dsh-primer`, `dsh-clinic`과 함께 플러그인 작성자를 지원합니다. 전체 제품군 카탈로그는 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```sh
npm test
npm run check
```

라이선스: [Apache-2.0](LICENSE).
