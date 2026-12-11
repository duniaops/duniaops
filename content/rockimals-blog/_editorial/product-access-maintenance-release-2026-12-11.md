# Rockimals access maintenance — release decision, 11 December 2026

The owner explicitly authorized committing the completed corrections and pushing to origin/main, then superseded the earlier no-deploy instruction with approval to deploy. This authorizes publishing the existing-site maintenance now. It does **not** publish topic 19: all eight sources remain draft with 2099 placeholder dates until the conditional 14 December window.

## Scope and validation

The [maintenance review](product-access-maintenance-2026-12-11.md), [current product reference](product-reference-2026-12-11.json) and [topic 19 revalidation](asteroid-speed-for-kids-review-2026-12-11.md) describe the verified iOS 1.5.9/current Play access model. The candidate contains 48 maintained existing article sources, eight draft revalidations, the eight-locale landing/support content, generated English landing source and corresponding review/runbook pointers. No article's original published/draft/slug/cover field is changed by this maintenance. Existing historical rights, source records and accepted art remain preserved.

The final full repository check on Node 24.24.0 passed **67 tests, 0 failures; 491 public files**. Existing 72-page/216-case touch-phone checks,189 successful link targets and the isolated 14 December simulation match the candidate content. Current output remains 13 topics / 104 articles; topic 19 is excluded. See the maintenance review for exact commands, initial generator/preview-helper diagnostics and evidence limits. No independent native-speaker or physical-device sign-off is implied.

## Git and deployment handoff

Start state: main equals verified live origin/main at `ee41f40fcc8437a8874a4b571ebb7a7b59f5abcb`. The working changes are the authorized maintenance and preparation, with empty staging. Review and stage only those explicit paths, run configured hooks, create one atomic product-access correction commit and push normally to verified origin/main. Do not rewrite history or include private working evidence. Follow the push-triggered Git-CD deploy rather than creating a duplicate manual deploy.

This pre-push release decision does not claim a future deploy or verification has already succeeded. After push, report the actual commit and Netlify deploy id/state/time in this chat. Verify all 48 maintained live articles, eight landing/support locales, representative copy and metadata/hashes, both store targets, 13-topic/104-article sitemap and the continued 404/sitemap absence of all eight topic 19 URLs. Only then call the maintenance live. On failure, report the partial state; do not pretend the draft articles were published or blindly redeploy.

The earlier “delivery pending / no deployment now” notes record the preparation checkpoint before this later authorization. The weekly 14 December gates still apply to topic 19; no second new topic is opened in the 7 December week. No schedule or account setting changes are part of this release.
