# RIMIIN Google 계정 연동 설정

RIMIIN의 Google 로그인과 Firestore 클라우드 동기화를 활성화하는 절차입니다.

## 1. Firebase 프로젝트 만들기

1. [Firebase Console](https://console.firebase.google.com/)에서 프로젝트를 생성합니다.
2. 프로젝트 설정(톱니바퀴) → 일반 → 내 앱에서 웹 앱(`</>`)을 추가합니다.
3. 표시되는 Firebase 웹 앱 설정에서 아래 6개 값을 확인합니다.

| 환경 변수 | Firebase 설정 항목 |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | `apiKey` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | `projectId` |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | `appId` |

## 2. Google 로그인 켜기

1. Firebase Console → Authentication → 시작하기
2. 로그인 방법(Sign-in method)에서 Google을 사용 설정합니다.
3. 지원 이메일을 선택하고 저장합니다.
4. Authentication 설정의 승인된 도메인에 배포 도메인 `rimiin.vercel.app`을 추가합니다. 이미 등록되어 있으면 건너뜁니다.

## 3. Firestore 만들기

1. Firebase Console → Firestore Database → 데이터베이스 만들기
2. 프로덕션 모드로 생성합니다.
3. 이 저장소의 `firestore.rules` 내용을 Firestore 규칙에 게시합니다.

규칙은 로그인한 사용자가 자신의 UID 문서(`users/{uid}`)만 읽고 쓸 수 있게 제한합니다.

## 4. Vercel 환경 변수 등록

Vercel 프로젝트 설정 → Environment Variables에 위 6개 환경 변수를 등록합니다.
Production뿐 아니라 Preview에서도 로그인 테스트를 하려면 Preview 환경에도 같은 값을 등록합니다.

값을 등록하거나 변경한 뒤에는 새 배포가 필요합니다. Preview 배포는 Preview 환경 변수를 사용합니다.

## 5. 데이터 동기화 사용

배포 후 RIMIIN → 설정 → 계정 연동에서 Google 계정으로 로그인합니다.

- **현재 기기 데이터 업로드**: 이 기기의 데이터를 클라우드에 저장합니다. 기존 클라우드 데이터는 덮어씁니다.
- **클라우드 데이터 가져오기**: 클라우드 데이터를 이 기기에 적용합니다. 현재 기기의 데이터는 교체되므로 먼저 백업하는 것을 권장합니다.

현재 구현은 자동 실시간 동기화가 아니라 사용자가 직접 업로드/가져오기를 실행하는 방식입니다.

## 데이터 안전 안내

Firebase 웹 설정값은 브라우저 앱에서 사용하는 공개 설정값이며, 데이터 보호는 Firestore 보안 규칙과 Firebase Authentication에 의존합니다. 서비스 계정 키나 비공개 서버 키를 브라우저 환경 변수에 넣지 마세요.

처음 연동하기 전에는 RIMIIN 설정에서 JSON 백업을 내려받아 두세요.
