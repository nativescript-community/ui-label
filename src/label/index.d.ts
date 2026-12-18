/**
 * Contains the Label class, which represents a custom label widget which correctly supports html.
 */ /** */

import { Color, Label as TNLabel } from '@nativescript/core';
import { Property } from '@nativescript/core/ui/core/properties';
/**
 * The properties of the Label, settable as attributes from a template (and from css for the `@cssProperty` ones).
 * The svelte 5 element attributes are built from it, see `svelte5`.
 */
export interface LabelProperties {
    /**
     * Gets or sets html string for the Label.
     */
    html: any; // can be string but also native NSAttributedString or android spannable

    verticalTextAlignment: VerticalTextAlignment;
    lineBreak: LineBreak;
    linkColor: string | Color;
    linkUnderline: boolean;
    selectable: boolean;
    /**
     * Fits the font size between `minFontSize` and `maxFontSize`. With `maxLines` above 1, it is the biggest size
     * that keeps the text in those lines (the height is measured from it), the smallest one is left to the ellipsis.
     */
    autoFontSize: boolean;
    autoFontSizeStep: number;
    minFontSize: number;
    maxFontSize: number;
}
/**
 * Represents a label with html content. Use this component instead WebView when you want to show just static HTML content.
 * [iOS support](https://developer.apple.com/library/ios/documentation/UIKit/Reference/NSAttributedString_UIKit_Additions/#//apple_ref/occ/instm/NSAttributedString/initWithData:options:documentAttributes:error:)
 * [android support](http://developer.android.com/reference/android/text/Html.html)
 */
export declare class Label extends TNLabel {
    /**
     * Gets the native [android widget](http://developer.android.com/reference/android/widget/TextView.html) that represents the user interface for this component. Valid only when running on Android OS.
     */
    android: any /* android.widget.TextView */;

    /**
     * Gets the native [UITextView](https://developer.apple.com/documentation/uikit/uitextview) that represents the user interface for this component. Valid only when running on iOS.
     */
    ios: any /* UITextView */;

    /**
     * Gets or sets string for the Label.
     */
    text: any; // can be string but also native NSAttributedString or android spannable
}
export interface Label extends LabelProperties {}
export type VerticalTextAlignment = 'initial' | 'top' | 'middle' | 'bottom' | 'center';
export type LineBreak = 'end' | 'start' | 'middle' | 'none';

export declare const htmlProperty: Property<Label, string>;
export declare const verticalTextAlignmentProperty: Property<Label, VerticalTextAlignment>;

export { createNativeAttributedString } from '@nativescript-community/text';
