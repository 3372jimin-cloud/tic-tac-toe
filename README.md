# Tic Tac Toe

브라우저에서 바로 실행되는 2인용 틱택토입니다. X와 O가 번갈아 두며, 점수는 브라우저에 저장됩니다.

## 실행

프로젝트 폴더에서 아래 명령을 실행한 뒤 `http://localhost:8000`을 여세요.

```sh
python -m http.server 8000
```

## 모바일

화면 크기와 안전 영역에 맞춰 레이아웃이 조정되며, 홈 화면에 설치할 수 있는 PWA입니다. 한 번 열어두면 서비스 워커가 게임을 캐시해 오프라인에서도 플레이할 수 있습니다.

- Android: 브라우저 메뉴에서 **홈 화면에 추가** 또는 **앱 설치**
- iPhone/iPad: Safari의 공유 메뉴에서 **홈 화면에 추가**

## 테스트

Node.js 20 이상에서 실행하세요.

```sh
node --test
```

## 배포

GitHub Pages: https://3372jimin-cloud.github.io/tic-tac-toe/
