# Git 작업 명령어 정리

이 문서는 `vscode` 하위 폴더를 개별 Git 프로젝트로 관리하고, `nsone` 프로젝트를 GitHub 원격 저장소에 연결/푸시할 때 사용한 명령어를 정리한 것이다.

## 1. Git 저장소 확인

현재 디렉터리가 Git 저장소인지 확인한다.

```bash
git rev-parse --show-toplevel
```

`/Users/ai/vscode` 하위의 개별 Git 저장소를 찾는다.

```bash
find /Users/ai/vscode -maxdepth 2 -name .git -type d -print | sort
```

특정 프로젝트의 상태를 확인한다.

```bash
git status --short --branch
```

현재 브랜치를 확인한다.

```bash
git branch --show-current
```

최근 커밋을 확인한다.

```bash
git log --oneline -3
```

## 2. 상위 Git 저장소 비활성화

`/Users/ai` 또는 `/Users/ai/vscode` 자체가 Git 저장소로 잡히지 않게 `.git` 디렉터리를 백업 이동했다.

```bash
mv /Users/ai/.git /Users/ai/.git.disabled-20260605
mv /Users/ai/vscode/.git /Users/ai/vscode/.git.disabled-20260605
```

이후 `/Users/ai/vscode` 자체는 Git 저장소가 아니고, 하위 프로젝트만 개별 Git 저장소로 관리된다.

## 3. nsone 첫 커밋

`nsone` 프로젝트의 변경 파일을 확인한다.

```bash
cd /Users/ai/vscode/nsone
git status --short
```

파일을 스테이징한다.

```bash
git add CLAUDE.md inout.html input_display.html
```

첫 커밋을 생성한다.

```bash
git commit -m "Initial commit for nsone static UI"
```

## 4. nsone 원격 저장소 연결

GitHub 원격 저장소를 `origin`으로 연결한다.

```bash
git remote add origin https://github.com/bye23mj/nsone.git
```

원격 설정을 확인한다.

```bash
git remote -v
```

원격 브랜치를 확인한다.

```bash
git ls-remote --heads origin
```

## 5. nsone 푸시

로컬 `master` 브랜치를 원격 `origin/master`로 푸시하고 upstream을 설정한다.

```bash
git push -u origin master
```

성공 후에는 아래처럼 추적 관계가 설정된다.

```bash
git branch -vv
```

이후부터는 `nsone` 저장소에서 아래 명령만 실행해도 현재 브랜치가 원격 저장소에 푸시된다.

```bash
git push
```

## 6. GitHub PAT 사용 시 주의

Personal Access Token은 명령어, 원격 URL, 설정 파일에 직접 저장하지 않는다.

권장 방식:

```bash
git push -u origin master
```

프롬프트가 나오면 다음처럼 입력한다.

```text
Username: x-access-token
Password: <GitHub Personal Access Token>
```

원격 URL에는 토큰 없는 주소만 유지한다.

```bash
git remote set-url origin https://github.com/bye23mj/nsone.git
```

## 7. egov-template-portal 개별 Git 프로젝트화

`egov-template-portal`을 개별 Git 저장소로 초기화했다.

```bash
cd /Users/ai/vscode/egov-template-portal
git init
git status --short --ignored
git add .
git commit -m "Initial commit for egov template portal"
```

생성물과 로컬 산출물은 `.gitignore`로 제외했다.

```text
.DS_Store
target/
work/tomcat-base/logs/
work/tomcat-base/webapps/
work/tomcat-base/work/
```

## 8. 최종 확인 명령

`vscode` 자체가 Git 저장소가 아닌지 확인한다.

```bash
git -C /Users/ai/vscode rev-parse --show-toplevel
```

정상적으로 비활성화된 경우 다음 메시지가 나온다.

```text
fatal: not a git repository (or any of the parent directories): .git
```

개별 Git 프로젝트 목록을 확인한다.

```bash
find /Users/ai/vscode -maxdepth 2 -name .git -type d -print | sort
```

예상 결과:

```text
/Users/ai/vscode/egov-template-portal/.git
/Users/ai/vscode/nsone/.git
/Users/ai/vscode/todo-app-dev/.git
```
