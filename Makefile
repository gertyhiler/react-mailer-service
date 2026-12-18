# Unix runbook contract v1.1: docs/runbooks/command-contract.md
SHELL := /bin/sh
.DEFAULT_GOAL := help
.NOTPARALLEL:
PNPM ?= pnpm
.PHONY: help doctor setup dev dev-api stop fmt check test verify build clean visual visual-update test-package preview-build deployment-validate
help: ## List commands; bare make changes nothing
	@printf 'Developer email template — Unix runbook v1.1\n'
	@awk 'BEGIN {FS = ":.*## "} /^[a-zA-Z0-9_-]+:.*## / {printf "  %-22s %s\n", $$1, $$2}' $(MAKEFILE_LIST)
doctor: ## Check required tools and Node 24; no installation or services
	@command -v git >/dev/null
	@command -v node >/dev/null
	@command -v $(PNPM) >/dev/null
	@node -e 'if (process.versions.node.split(".")[0] !== "24") { console.error("Node 24 required"); process.exit(1); }'
	@test "$$($(PNPM) --version)" = "10.26.2" || { printf 'pnpm 10.26.2 required\n'; exit 1; }
setup: doctor ## Install frozen dependencies (network); preserves configuration
	$(PNPM) install --frozen-lockfile
dev: ## Run React Email preview with source hot reload in foreground
	$(PNPM) dev
dev-api: ## Run Fastify API in foreground; localhost:5424/docs
	$(PNPM) dev:api
stop: ## No managed background services; foreground processes stop with Ctrl-C
	@printf 'Stop preview/API with Ctrl-C in their owning terminal. No background services are managed.\n'
fmt: ## Rewrite formatting
	$(PNPM) format
check: ## Static checks; library type artifacts may be generated
	$(PNPM) check
test: ## Run autonomous library and API tests once
	$(PNPM) test
verify: check test ## Sequential check then test; no production build or Docker
build: ## Build distributable ESM/declarations and API; no publication
	$(PNPM) build
clean: ## Remove fixed generated artifacts after Git and symlink checks
	node scripts/clean.mjs
visual: ## Compare baselines in pinned Linux/amd64 Docker runtime; may download image
	node scripts/visual.mjs check
visual-update: ## Rewrite canonical baselines in Docker; requires visual review
	node scripts/visual.mjs update
test-package: ## Build/pack/install in temporary JS consumer (network), verify types
	$(PNPM) test:package
preview-build: ## Build the React Email preview application separately
	$(PNPM) preview:build
deployment-validate: ## Validate workflow YAML syntax/format only; no deployment
	$(PNPM) exec prettier --check .github/workflows/*.yml
