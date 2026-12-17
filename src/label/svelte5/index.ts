// The single entry of a Svelte 5 app: `register()` of the `label` tag and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { CoreTypes, EventData } from '@nativescript/core';
import type { LabelProperties } from '..';

export interface LinkTapEventData extends EventData {
    link?: string;
}

// the attributes of the label, to type a tag registered under another name (see the README)
export type LabelAttributes = svelteNative.JSX.LabelAttributes;

// Registers `label`, replacing the core one. The plugin is only loaded when the tag is first used.
export function register() {
    registerNativeViewElement('label', () => require('..').Label, null, {}, { override: true });
}

// This plugin replaces the core Label (`registerNativeViewElement('label', ...)` with `override`), so the
// core `LabelAttributes` of the `label` tag are extended in place.
declare global {
    namespace svelteNative.JSX {
        interface LabelAttributes extends Partial<LabelProperties> {
            // a core TextBase property that svelte-native only types on `textview`
            maxLines?: CoreTypes.MaxLinesType | string;
            'ios:selectable'?: boolean;
            'on:linkTap'?: (args: LinkTapEventData) => void;
            onlinkTap?: (args: LinkTapEventData) => void;
        }
    }
}
