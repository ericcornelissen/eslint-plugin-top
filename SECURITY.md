<!-- SPDX-License-Identifier: CC0-1.0 -->

# Security Policy

All security issues in _@ericcornelissen/eslint-plugin-top_ should be reported
publicly as bugs. Private reports will be made public by the maintainers after
7 days with best-effort attribution. Nevertheless, we will acknowledge security
audits and publish vulnerability advisories for legitimate vulnerabilities.

This document should be considered expired after 2027-06-01. If you are reading
this after that date, try to find an up-to-date version in the official source
repository.

## Supported Versions

The table below shows which versions of the project are currently supported with
security updates.

| Version | End-of-life |
| ------: | :---------- |
|   3.x.x | -           |
|   2.x.x | 2024-03-26  |
|   1.x.x | 2023-09-01  |
|   0.x.x | 2023-05-26  |

## Threat Model

The plugin considers ESLint and the plugin configuration to be trusted. All
other inputs, most notably the source code being analyzed, are considered
untrusted. Any violation of availability is considered a security issue.

The project considers the GitHub infrastructure and all project maintainers to
be trusted. Any action that can be performed on the repository by any GitHub
user is considered untrusted.

## Advisories

An advisory will be created only if a vulnerability affects at least one
released versions of the project. The affected versions range of an advisory
will by default include all unsupported versions of the project at the time of
disclosure.

All advisories are listed in the table below, ordered most to least recent by
publication date.

| ID  | Date | Affected version(s) | Patched version(s) | Credit |
| :-- | :--- | :------------------ | :----------------- | :----- |
| -   | -    | -                   | -                  | -      |

## Acknowledgments

If you conduct a security audit of this project we would like to acknowledge it.
If you found a security issue, you will be credited in the advisory. If you find
nothing but the audit report is publicly available we will acknowledge it too.

We would like to publicly thank the following reporters:

- _None yet_
