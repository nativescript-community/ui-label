// Types of the label element for @nativescript-community/svelte-native >= 5 (svelte-check): a Svelte 5 app
// only has to import `@nativescript-community/ui-label/svelte5` to get them. No runtime.
import type { CoreTypes, EventData } from '@nativescript/core';
import type { LabelProperties } from '..';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

export interface LinkTapEventData extends EventData {
    link?: string;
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
