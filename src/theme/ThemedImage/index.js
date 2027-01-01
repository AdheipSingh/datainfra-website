import React from "react"
import ThemedImage from "@theme-original/ThemedImage"
import { useThemeConfig } from "@docusaurus/theme-common"

/**
 * ThemedImage, for a site with one theme. It applies to every ThemedImage on
 * the site.
 *
 * Docusaurus's ThemedImage puts both the light and the dark image in the page
 * HTML. Its CSS hides both and shows one only once JavaScript has set the
 * theme on the page. With the theme switch off, that meant feeds showed every
 * picture twice and readers without JavaScript saw none.
 *
 * So while the switch is off and the reader's system theme is ignored
 * (colorMode in docusaurus.config.js: disableSwitch true,
 * respectPrefersColorScheme false), this renders one plain <img>, the image
 * of the default theme. Otherwise it is Docusaurus's own ThemedImage.
 */
export default function ThemedImageWrapper(props) {
    const {
        colorMode: { defaultMode, disableSwitch, respectPrefersColorScheme },
    } = useThemeConfig()

    if (!disableSwitch || respectPrefersColorScheme) {
        return <ThemedImage {...props} />
    }

    const { sources, alt, ...rest } = props
    return <img src={sources[defaultMode] || sources.dark || sources.light} alt={alt} {...rest} />
}
