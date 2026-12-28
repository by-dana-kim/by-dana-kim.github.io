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

- Umami Cloud에서 `by-dana-kim.github.io`를 등록하고 발급받은 공개 Website ID를 `js/site.js`의 `umamiWebsiteId`에 설정합니다. API 키나 로그인 정보는 입력하지 않습니다. 값이 비어 있으면 분석 스크립트를 불러오지 않습니다.
- 통계는 설정이 main에 배포된 뒤부터 수집됩니다. dev, 로컬, 피규어 확대 화면, GPC나 Do Not Track을 켠 브라우저는 제외합니다.
- 통계에서 `/work/research`와 `/project/face-to-face`처럼 표시되는 경로는 탭과 작품을 구분하는 용도입니다. 실제 주소는 링크 생성기에서 복사합니다. 방문 시 URL의 UTM 값만 선별하고 참조 주소는 출처 도메인까지만 사용합니다.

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
