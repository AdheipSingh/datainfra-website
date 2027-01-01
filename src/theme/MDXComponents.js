import React from "react"
// Import the original mapper
import MDXComponents from "@theme-original/MDXComponents"
import MDXImg from "@theme/MDXComponents/Img"
import TerminalWindow from "@site/src/components/TerminalWindow/index.jsx"
import Installation from "@site/src/components/Installation/index.jsx"
import GoInstallation from "@site/src/components/GoInstallation/index.jsx"

// Post images were drawn for a white page. Each one sits on a light panel
// (styled as .blog-figure in custom.css) so diagrams read as designed on the
// dark site. A <span>, not a <figure>: markdown puts images inside a <p>.
function PanelImg(props) {
    return (
        <span className="blog-figure">
            <MDXImg {...props} />
        </span>
    )
}

export default {
    // Re-use the default mapping
    ...MDXComponents,
    img: PanelImg,
    TerminalWindow,
    Installation,
    GoInstallation,
}
