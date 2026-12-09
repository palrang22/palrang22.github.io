# palrang22.github.io

[Astro](https://astro.build) + [Fuwari](https://github.com/saicaca/fuwari) 기반 블로그. `main`에 push하면 GitHub Actions가 빌드해서 GitHub Pages로 배포한다.
이전 Jekyll(Chirpy) 버전은 `jekyll-deprecated` 브랜치에 있다.

## 로컬 실행

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # astro build + pagefind 검색 인덱스 → dist/
pnpm preview
```

## 글 쓰기

```sh
pnpm new-post <slug>/index   # src/content/posts/<slug>/index.md (category는 직접 채우기)
```

- 이미지와 함께 쓰려면 `src/content/posts/<slug>/index.md`로 폴더를 만들고 이미지를 같은 폴더에 둔 뒤 `./image.png`로 참조.
- `category: ["대주제", "소주제"]`는 필수. 사이드바 카테고리 트리와 `/categories/<대주제>/<소주제>/` 목록이 여기서 만들어진다.
- 코드블록 밖에서 `:이름`(예: `key:value`)은 `\:`로, `$`는 `\$`로 이스케이프 (Fuwari의 directive/수식 문법).

## velog 글 가져오기

```sh
node scripts/import-velog.mjs
```

velog 공개글을 받아 `src/content/posts/<slug>/`에 쓰고 이미지를 webp로 내려받는다. slug와 카테고리는 `scripts/velog-map.json`(velog url_slug → `{ title, slug, category }`)에서 정한다. 매핑이 없는 새 글이 있으면 목록을 출력하고 실패하니, map에 추가한 뒤 다시 실행.

## License

코드는 Fuwari의 [MIT](LICENSE) 라이선스, 글은 CC BY 4.0.
