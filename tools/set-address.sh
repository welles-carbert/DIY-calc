#!/bin/sh
# Switch the site to a new address in canonical tags, JSON-LD, sitemap.xml and robots.txt.
# Run from the repo root: sh tools/set-address.sh https://diy.example.com
set -eu
new="${1%/}"
case "$new" in https://*) ;; *) echo "Give the full address, starting with https://"; exit 1 ;; esac
old=$(sed -n 's|^Sitemap: \(.*\)/sitemap.xml$|\1|p' docs/robots.txt)
[ -n "$old" ] || { echo "No current address found in docs/robots.txt"; exit 1; }
for f in docs/*.html docs/sitemap.xml docs/robots.txt; do
  sed "s|$old/|$new/|g" "$f" > "$f.tmp" && mv "$f.tmp" "$f"
done
echo "$old -> $new in $(grep -l "$new/" docs/*.html docs/sitemap.xml docs/robots.txt | wc -l) files. Old address left: $(grep -l "$old/" docs/* | wc -l)"
