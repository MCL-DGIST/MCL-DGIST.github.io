# Motion Control Lab 홈페이지

DGIST Motion Control Lab의 홈페이지입니다. 빌드 과정 없이 HTML, CSS, JavaScript만으로 동작하고 GitHub Pages로 배포합니다. `index.html`을 더블클릭하면 PC에서 바로 확인할 수 있습니다.

## 내용 고치기

`data/` 폴더의 파일만 고치면 됩니다. 각 파일 맨 위에 작성 방법이 적혀 있습니다. 고친 뒤 `main`에 올리면 1~2분 안에 반영됩니다.

| 고칠 내용 | 파일 |
| --- | --- |
| 논문 | `data/publications.js` |
| 구성원 (팀, 메일), 졸업생 | `data/people.js` (사진은 `assets/people/`) |
| 소식, 유튜브 영상 | `data/news.js` (사진은 `assets/news/`) |
| 팀 소개, 단어 사전, 연구 과제 | `data/teams.js` |
| 홈, 지원 안내, 교수님 소개 문구 | 각 `.html` 파일 (`lang="ko"`와 `lang="en"`을 함께 고치기) |

### 논문 추가 예시

```js
{"y": 2027, "k": "j", "g": ["precision"], "t": "Paper title", "a": "First Author, Sehoon Oh", "v": "IEEE Transactions on Industrial Electronics", "b": "T-IE", "doi": "10.1109/..."},
```

`g`(팀)는 여러 개를 적을 수 있습니다: `precision` `quadruped` `dualarm` `vehicle` `actuator` `rehab` `other`

글꼴: [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL)
