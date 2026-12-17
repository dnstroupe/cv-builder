# Security policy

## Supported versions

Only the latest version on the `main` branch (and the live site built from it)
receives security fixes.

## Reporting a vulnerability

**Please do not report security problems in public issues.**

Report them privately through GitHub:
[Report a vulnerability](https://github.com/s1mpLyy/cv-builder/security/advisories/new).

Include what you found, steps to reproduce it, and the impact you expect. You
should get a first reply within 7 days. Once a fix is released we are happy to
credit you in the advisory.

## Scope

CV Builder runs entirely in the browser. Issues we especially care about:

- Cross-site scripting through CV fields, pasted content, imported JSON, or `#cv=` / `#cv-url=` links.
- Anything that sends CV data off the device without the user's action.
- Supply-chain problems in our dependencies or GitHub Actions workflows.
