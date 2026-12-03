"use client";

/**
 * Re-export of the `border-beam` package, kept here so the rest of the app
 * imports it through the project's own ui folder and the dependency can be
 * swapped without touching a call site.
 *
 * The dependency is deliberate and was weighed: it ships no runtime
 * dependencies of its own (React is a peer), and the effect it draws — a
 * travelling conic beam with layered glow behind a rounded mask — is a few
 * hundred lines of generated CSS per instance, not something worth hand
 * rolling for one composer.
 */
import { BorderBeam } from "border-beam";
import type {
  BorderBeamProps,
  BorderBeamSize,
  BorderBeamTheme,
  BorderBeamColorVariant,
} from "border-beam";

export type {
  BorderBeamProps,
  BorderBeamSize,
  BorderBeamTheme,
  BorderBeamColorVariant,
};

export { BorderBeam };
export default BorderBeam;
