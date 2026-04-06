#!/usr/bin/env python3
from pathlib import Path
import argparse
import sys

ROOT = Path(__file__).resolve().parents[1]

REQUIRED = [
    "README.md",
    "AGENTS.md",
    ".cursorrules",
    "docs/PRODUCT_SPEC.md",
    "docs/LANDING_PAGE_LOCK.md",
    "docs/TYPOGRAPHY_AND_SPACING_LOCK.md",
    "docs/SECTION_COPY_LOCK.md",
    "docs/ACCEPTANCE_CRITERIA.md",
    "docs/PHASE_PLAN.md",
    "docs/machine/data_model.csv",
    "docs/machine/routes.csv",
    "docs/machine/brand_tokens.csv",
    "docs/machine/landing_layout.csv",
    "docs/machine/copy_lock.csv",
    "apps/web/src/app/page.tsx",
    "apps/web/src/components/marketing/PaperStageLandingPage.tsx",
    "brand/logos/stage-petal-mark.svg",
]

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--spec-only", action="store_true")
    args = parser.parse_args()

    missing = [p for p in REQUIRED if not (ROOT / p).exists()]
    if missing:
        print("Missing required files:")
        for item in missing:
            print(" -", item)
        sys.exit(1)

    print("Spec-pack verification passed.")
    if args.spec_only:
        print("Spec-only mode complete.")
    else:
        print("Runtime verification not implemented in this scaffold yet.")
    sys.exit(0)

if __name__ == "__main__":
    main()
