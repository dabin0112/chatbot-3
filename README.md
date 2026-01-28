# 뉴스 챗봇

키워드를 입력하면 관련 뉴스를 검색하고, 요약하며, 대화할 수 있는 챗봇 애플리케이션입니다.

## 기능

- 🔍 키워드 기반 뉴스 검색 (최대 10개)
- 📋 뉴스 자동 요약 (Google Gemini API 사용)
- 💬 뉴스 기반 대화형 챗봇

## 기술 스택

- **Next.js 14** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Google Gemini API** - AI 요약 및 챗봇
- **NewsAPI** - 뉴스 검색 (선택사항)

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 변수를 설정하세요:

```env
GEMINI_API_KEY=your_gemini_api_key_here
NEWS_API_KEY=your_news_api_key_here  # 선택사항
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## Vercel 배포

### 1. Vercel에 프로젝트 연결

1. [Vercel](https://vercel.com)에 로그인합니다.
2. "Add New Project"를 클릭합니다.
3. GitHub 저장소를 선택하거나 프로젝트를 업로드합니다.

### 2. 환경 변수 설정

프로젝트 설정에서 Environment Variables를 추가합니다:

1. 프로젝트 대시보드에서 **Settings** > **Environment Variables**로 이동
2. 다음 환경 변수를 추가합니다:
   - **Key**: `GEMINI_API_KEY`
     **Value**: `AIzaSyC-TXmb9ywegUNznedRJD0fGVX9pY1oME0` (또는 본인의 API 키)
     **Environment**: Production, Preview, Development 모두 선택
   
   - **Key**: `NEWS_API_KEY` (선택사항)
     **Value**: 본인의 NewsAPI 키
     **Environment**: Production, Preview, Development 모두 선택

3. **Save**를 클릭합니다.

### 3. 배포

```bash
# Vercel CLI 사용
npm i -g vercel
vercel

# 또는 GitHub에 푸시하면 자동 배포됩니다
git push origin main
```

### 4. 배포 확인

배포가 완료되면 Vercel이 제공하는 URL에서 애플리케이션을 확인할 수 있습니다.

## API 키 발급

### Google Gemini API

1. [Google AI Studio](https://makersuite.google.com/app/apikey)에 접속
2. API 키 생성
3. 생성된 키를 `GEMINI_API_KEY` 환경 변수에 설정

### NewsAPI (선택사항)

1. [NewsAPI](https://newsapi.org/)에 가입
2. 무료 티어 API 키 발급 (일일 100 요청)
3. 생성된 키를 `NEWS_API_KEY` 환경 변수에 설정

## 주의사항

- NewsAPI가 없거나 실패할 경우, 기본 Mock 데이터가 표시됩니다.
- 실제 프로덕션 환경에서는 더 안정적인 뉴스 소스를 사용하는 것을 권장합니다.
- API 키는 절대 공개 저장소에 커밋하지 마세요.

## 라이선스

MIT
