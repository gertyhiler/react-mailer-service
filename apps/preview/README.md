# React Email preview

Standard React Email with thin wrappers around the library templates and their
examples. Relative source imports are intentional: the CLI watches local source
dependencies but does not follow workspace package exports for hot reload. There
is no duplicated markup. Published exports are verified separately by make
test-package.

Run from the root with make dev on localhost:5425; build with make preview-build.
The preview UI is pinned explicitly so clean builds do not ask to install it.
