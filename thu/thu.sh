python3 -m venv "$RUNNER_TEMP/v" && "$RUNNER_TEMP/v/bin/pip" install -q playwright==1.56.0 && "$RUNNER_TEMP/v/bin/python" thu/chup.py | tee thu/chup.txt
