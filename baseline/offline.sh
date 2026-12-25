#!/bin/bash
set -eu
unset OPENAI_API_KEY OPENAI_BASE_URL OPENAI_MODEL OPENAI_TIMEOUT
export PYTHONPATH="$PWD/src" HONEYGPT_JSON_LOG_DIR="$PWD/var/json" dst_host=127.0.0.1
envdir="${1:-../.honey-env}"
mkdir -p var/{run,json,log/cowrie,lib/cowrie/tty}
cmp baseline/loopback.cfg etc/cowrie.cfg
"$envdir/bin/python" "$envdir/bin/twistd" -n --pidfile= cowrie >var/run/offline.log 2>&1 &
pid=$!
trap 'kill "$pid" 2>/dev/null || true; wait "$pid" || true' EXIT
for i in {1..80}; do
  kill -0 "$pid" || exit 1
  grep -q 'CowrieSSHFactory starting on 22222' var/run/offline.log && break
  sleep .2
done
grep -q 'CowrieSSHFactory starting on 22222' var/run/offline.log
( sleep 1; printf 'uname\n'; sleep 2 ) | sshpass -p local-dummy ssh -F /dev/null -tt -o HostKeyAlgorithms=+ssh-rsa -o PreferredAuthentications=password -o NumberOfPasswordPrompts=1 -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o ConnectTimeout=4 -p 22222 root@127.0.0.1 >var/run/offline.out 2>&1 &
client=$!
for i in {1..60}; do
  grep -q 'RESP : Linux' var/run/offline.log && break
  kill -0 "$client" 2>/dev/null || break
  sleep .2
done
kill "$pid" 2>/dev/null || true
wait "$pid" || true
trap - EXIT
wait "$client" || true
grep -q 'RESP : Linux' var/run/offline.log
grep -q "^Linux" var/run/offline.out
echo 'SSH login + cached uname OK'
