# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- The bridges and participants are read when the module connects.
- Bridges and participants can be typed in or set with a variable.

### Changed

- Moved to the current Companion module API.
- The variables are now called `bridge_1` and `participant_1` instead of `Bridge 1` and `Participant 1`, because Companion no longer accepts names with spaces. Buttons that use them need to be updated.
- The API key is kept with the other secrets in Companion.

### Fixed

- The connection status shows whether Zoom Bridge can be reached, and errors from Zoom Bridge are logged.
- The Pin participant and Remove Pin presets have all their settings.
- A command no longer stops the module when Zoom Bridge does not answer.

## [1.0.2]

- Last release for Companion 2.
