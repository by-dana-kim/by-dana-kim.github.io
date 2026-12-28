# by-dana-kim.github.io

Dana Kim의 개인 사이트. 빌드 도구 없는 순수 HTML / CSS / JavaScript.
게시 주소: **https://by-dana-kim.github.io** (`main` 브랜치에 push하면 GitHub Pages가 자동 배포)

## 협업과 미리보기

- `dev`에서 작업하고 `git push origin dev`로 올리면 [공개 미리보기](https://by-dana-kim.github.io/dev/)에서 확인할 수 있습니다. 미공개 자료나 개인정보는 올리지 마세요.
- 검토가 끝나면 `dev`에서 `main`으로 Pull Request를 열어 반영합니다. `main`에 별도 수정이 있었다면 먼저 `dev`에 병합합니다.
- 사이트 내부 링크와 이미지 경로는 상대 경로로 작성합니다. 배포 대상은 각 브랜치의 루트 HTML 파일과 `assets/`, `css/`, `js/`입니다.
- GitHub Actions에서 `Check dev preview`가 성공하면 `main`의 `Publish main and dev`가 두 브랜치를 함께 배포합니다. `main`에 push하면 기본 Pages 배포가 끝난 후 미리보기가 다시 추가됩니다. 필요하면 Actions에서 `Publish main and dev`를 `main` 기준으로 다시 실행합니다.

### 한국어로 검토하고 의견 남기기

- [Vision](https://by-dana-kim.github.io/dev/vision.html)과 [Work](https://by-dana-kim.github.io/dev/work.html) 상세 페이지에서 본문 오른쪽의 **EN / 한국어**를 눌러 해당 글만 전환합니다. 기본 언어는 영어입니다. 메뉴, 작품명, 상세 정보, 목록, About, CV는 영문으로 유지됩니다.
- Home, Vision, About, CV와 Work 상세 페이지에서 **Feedback**을 누르면 본문 아래 입력란으로 이동합니다. 같은 탭에서 페이지별로 초안이 유지됩니다. 작품과 논문이 한 페이지에 있으면 각 본문과 의견을 따로 검토할 수 있습니다.
- **Review on GitHub**를 누르면 페이지 주소와 의견이 담긴 이슈 작성 화면이 열립니다. 언어 전환이 가능한 페이지는 선택한 언어도 주소에 포함됩니다. 로그인 후 **Create**를 눌러야 공개 등록됩니다. 긴 의견은 안내에 따라 복사해서 붙여 넣습니다. 민감한 내용은 GitHub로 보내지 말고 **Copy**로 따로 공유하세요.
- 등록된 의견은 [GitHub Issues](https://github.com/by-dana-kim/by-dana-kim.github.io/issues)에서 확인합니다. 제목은 `[dev]`로 시작합니다. 공개 저장소라 누구나 이슈를 만들 수 있으므로 작성자 계정을 확인합니다. 의견을 검토한 뒤 수동으로 수정합니다.
- Work의 한국어 본문은 `js/ko.js`에서, Vision은 `vision.html`의 `koVision` 템플릿에서 수정합니다. `js/preview.js`는 `/dev/`에서만 언어 전환과 의견 입력을 활성화합니다. 로컬에서는 저장소를 `dev/` 경로로 제공하는 서버에서 확인합니다.

### 방문 통계와 공유 링크

[UTM 링크 만들기](https://by-dana-kim.github.io/dev/utm.html)에서 목적지와 공유할 곳을 선택한 뒤 주소를 복사합니다. 생성한 링크는 공개 사이트로 연결됩니다. 같은 캠페인 이름을 쓰면 Instagram, LinkedIn, 지원서 등 출처별 방문을 비교할 수 있습니다. UTM은 외부에 공유할 때만 사용하고 이름이나 이메일을 넣지 않습니다.

1. [Google Analytics](https://analytics.google.com/)에서 GA4 속성을 만들고 **관리 → 데이터 스트림 → 웹**에서 `https://by-dana-kim.github.io`를 등록합니다. 웹 스트림의 공개 측정 ID(`G-…`)를 `js/site.js`의 `ga4MeasurementId`에 입력합니다. 비밀번호나 API 키는 필요 없습니다.
2. 웹 스트림의 **향상된 측정**에서 동영상 참여를 켭니다. 사이트가 탭 이동을 직접 집계하므로 페이지 조회수의 고급 설정에서 브라우저 방문 기록 변경에 따른 자동 조회수 집계는 끕니다.
3. 통계를 공유하려면 속성 관리자가 **관리 → 속성 액세스 관리 → + → 사용자 추가**에서 상대방의 Google 계정 이메일을 입력합니다. 조회만 할 때는 뷰어 역할을 선택합니다.

측정 ID가 비어 있으면 통계와 동의 안내가 꺼집니다. 설정을 main에 배포한 뒤 방문자가 **Allow**를 눌러야 Google 태그를 불러옵니다. 선택은 하단의 **Cookies**에서 바꿀 수 있습니다. dev, 로컬, UTM 생성기, 피규어 확대 화면, GPC나 Do Not Track을 켠 브라우저는 제외합니다. 세션 녹화는 사용하지 않습니다.

- **트래픽 획득**에서 세션 소스/매체와 캠페인을 비교합니다. 첫 페이지 조회에는 UTM 값만 선별해 붙이고 외부 참조 주소는 출처 도메인까지만 사용합니다.
- **페이지 및 화면**에서 `/work/research`, `/project/face-to-face` 등으로 탭과 작품을 구분합니다. 이 경로는 보고서용이므로 공유할 주소는 링크 생성기에서 복사합니다.
- **이벤트**에서 논문 링크(`paper_link_click`), 외부 YouTube 링크(`video_link_click`), 연락처(`contact_click`) 클릭을 확인합니다. 연락처별로 보려면 이벤트 매개변수 `method`를 이벤트 범위의 맞춤 측정기준으로 등록합니다. 이메일 클릭은 발송 여부를 의미하지 않습니다. 내장 동영상의 재생과 진행률은 GA4의 향상된 측정에서 집계합니다.

## 구조

```
.
├── index.html      # Home: 작품 스틸 슬라이드쇼 (자동 넘김, 화살표/키보드/스와이프)
├── work.html       # Work: Projects 그리드 · Research · Grants (서브탭)
├── project.html    # 작품·논문·프로젝트 한 건 (?id=제목-슬러그)
├── about.html      # About: 사진 · 소개글 · Research(Themes, Media & methods)
├── cv.html         # CV: Education · Research · Grants · Exhibitions · Awards & selections · Experience · Activities · Research areas
├── css/site.css    # 스타일 전체 (상단 :root 에 색·폰트 토큰)
├── js/main.js      # 콘텐츠 데이터 (내용 수정은 여기서만)
├── js/site.js      # 페이지 렌더링
├── js/analytics.js # 통계 수집 동의 및 GA4 이벤트
└── assets/         # profile.jpg · works/ 작품 이미지
```

기본 사이트 언어는 영어이고 em dash(—) 대신 하이픈(-)을 씁니다.

## 내용 수정하기

모든 글과 목록은 `js/main.js`의 배열에 있습니다. 파일 맨 위 주석에 필드 설명이 있습니다.

- **작품**(`works`): `title`, `year`, `medium`(매체), `where`(목록용 짧은 표기), `embed`(YouTube id), `image`(썸네일), `images`(작품 페이지 갤러리), `desc`, `details`, `links`
  - `upcoming: "YYYY-MM-DD"`: 그 날짜까지 Upcoming 태그가 붙고, 이미지가 없으면 그리드에 번진 색면으로 표시
  - `gridBlur: true`: 이미지가 있어도 전시 전까지 그리드에서는 색면 유지 · `homeImage`: 홈 슬라이드에만 쓸 다른 이미지
  - `desc`에는 본문 문자열 또는 `[{ heading, text }]` 형식의 배열을 사용합니다. 소제목이 없는 도입부에서는 `heading`을 생략하고, 문단은 `\n\n`으로 나눕니다.
  - `details`에 `[{ label, text }]` 형식으로 전시명·장소·기간 등을 넣으면 상세 페이지 오른쪽에 표시됩니다. 상영 이력처럼 한 항목에 여러 줄이 필요하면 `text`에 문자열 배열을 넣습니다.
  - 관련 논문은 `{ label, text, paper, after }`로 넣으면 `paper`(논문 제목)가 Research 항목으로 연결됩니다.
- **논문·발표**(`publications`): `authors`(본인 이름은 자동 굵게), `venue`, `tag`, `link`(PDF/도서관 기록), `abstract`
  - Research 목록에만 사용할 이미지 경로는 `thumbnail`에 넣습니다. 이 값이 없으면 `image`를 사용하고, 둘 다 없으면 글만 표시합니다.
- **지원사업**(`projects`): `meta`(CV용 짧은 크레딧), `credit`(페이지용 전체 크레딧), `images`, `keywords`
- **전시**(`exhibitions`), **수상·선정**(`awards`), **활동**(`activities`), **학력**(`education`), **경력**(`experience`)
- **연구 주제**: `researchThemes`, `researchMedia`
- **소개글**: `about.html` 본문 직접 편집
- **연락처**: 각 HTML 파일의 내비게이션에 있는 `.side__contact` 링크 수정

## 이미지 넣기

`assets/works/`에 JPG를 넣고(웹용 2000px 폭, 품질 85 정도) 해당 작품의 `image` / `images`에 경로를 적습니다.
YouTube 영상만 있는 작품은 `embed`의 썸네일을 자동으로 씁니다.

## 로컬에서 보기

```bash
python3 -m http.server 5173   # http://localhost:5173
```
