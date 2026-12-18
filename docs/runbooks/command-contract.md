# Unix runbook contract v1.1

Platform: macOS/Linux, GNU Make and POSIX shell. make help is the executable
index; bare make changes nothing. Node 24 and pnpm 10.26.2 are required. Docker is
needed only for canonical visual tests, not ordinary library/API development.

| Command | Meaning                                                                   |
| ------- | ------------------------------------------------------------------------- |
| doctor  | Diagnose tools; no installation, services or secrets                      |
| setup   | Frozen install; may use network, preserves config/data                    |
| dev     | Primary preview process in foreground                                     |
| stop    | Explain Ctrl-C: no background services are managed                        |
| fmt     | Intentionally rewrite formatting                                          |
| check   | Non-fixing static checks; disposable library type artifacts allowed       |
| test    | Complete autonomous unit/API tests once, no watch                         |
| verify  | check then test, ordered even with make -j; no distribution build         |
| build   | Distribution artifacts only; never publish                                |
| clean   | Fixed generated paths, refuses tracked files/symlinks before any deletion |

Additional commands describe effects in help: dev-api, visual, visual-update,
test-package, preview-build and deployment-validate. Visual/package commands can
download tools/dependencies. Baseline updates require inspection, not automatic
acceptance. deployment-validate covers YAML syntax/format, not GitHub runtime.
Failures propagate nonzero status. No deploy, shared DB mutation or SSH occurs.
clean preserves dependencies, baselines, env, source and local working notes;
stop foreground servers before removing generated files. No broad git clean.
