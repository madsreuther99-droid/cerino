#!/bin/sh
# Puts Cerino for Chrome in one file people can download
cd "$(dirname "$0")/.." && rm -rf /tmp/pk public/cerino-chrome.zip && mkdir -p /tmp/pk/Cerino && cp helper/chrome/* src/agent.js src/slow.js public/icon.png /tmp/pk/Cerino/ && cp src/agent.js src/slow.js public/ && (cd /tmp/pk && zip -qrX - Cerino) > public/cerino-chrome.zip
