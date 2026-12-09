#!/usr/bin/env python3
"""Print a JSON report of the CI runtime this script is executing in.

Called by the CI workflow both as `shell: python` steps and through a
GITHUB_PATH entry, so it is executable and dependency-free.
"""

import json
import os
import platform
import sys

report = {
    "pipeline": os.environ.get("PIPELINE", ""),
    "python": platform.python_version(),
    "system": platform.system(),
    "machine": platform.machine(),
    "github_ref": os.environ.get("GITHUB_REF", ""),
    "github_run_id": os.environ.get("GITHUB_RUN_ID", ""),
    "runner_os": os.environ.get("RUNNER_OS", ""),
    "runner_arch": os.environ.get("RUNNER_ARCH", ""),
}

json.dump(report, sys.stdout, indent=2)
print()
