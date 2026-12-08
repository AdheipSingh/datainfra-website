// The drawing of the /services stack, converted mechanically from the
// approved design (attribute names to JSX, the accent to var(--bz-accent),
// text colors to their tokens). Coordinates are exactly as designed; do
// not edit them by hand. Leader lines and label text live in index.jsx.
import React from "react"

// The dashed wattplane line up the back corner, behind every layer.
export const SPINE = (
    <g opacity="0.9">
        <line x1="300.0" y1="374.0" x2="300.0" y2="39.6" stroke="var(--bz-accent)" strokeWidth="2" strokeDasharray="5 6" />
    </g>
)

// Each layer's slab, the objects on it and its spine marker dot, 1 to 4.
export const LAYER_ART = {
    1: (
        <>
            <polygon points="490.5,484.0 300.0,594.0 300.0,583.0 490.5,473.0" fill="#0E131C" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="109.5,484.0 300.0,594.0 300.0,583.0 109.5,473.0" fill="#0B1019" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="300.0,363.0 490.5,473.0 300.0,583.0 109.5,473.0" fill="#121926" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <line x1="319.1" y1="374.0" x2="128.5" y2="484.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="280.9" y1="374.0" x2="471.5" y2="484.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="338.1" y1="385.0" x2="147.6" y2="495.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="261.9" y1="385.0" x2="452.4" y2="495.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="357.2" y1="396.0" x2="166.6" y2="506.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="242.8" y1="396.0" x2="433.4" y2="506.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="376.2" y1="407.0" x2="185.7" y2="517.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="223.8" y1="407.0" x2="414.3" y2="517.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="395.3" y1="418.0" x2="204.7" y2="528.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="204.7" y1="418.0" x2="395.3" y2="528.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="414.3" y1="429.0" x2="223.8" y2="539.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="185.7" y1="429.0" x2="376.2" y2="539.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="433.4" y1="440.0" x2="242.8" y2="550.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="166.6" y1="440.0" x2="357.2" y2="550.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="452.4" y1="451.0" x2="261.9" y2="561.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="147.6" y1="451.0" x2="338.1" y2="561.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="471.5" y1="462.0" x2="280.9" y2="572.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="128.5" y1="462.0" x2="319.1" y2="572.0" stroke="#1B2230" strokeWidth="0.8" />
            <polygon points="338.1,411.4 307.6,429.0 307.6,371.8 338.1,354.2" fill="#131A26" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="265.7,404.8 307.6,429.0 307.6,371.8 265.7,347.6" fill="#0F151F" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="296.2,330.0 338.1,354.2 307.6,371.8 265.7,347.6" fill="#1A2232" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <line x1="269.5" y1="393.8" x2="303.8" y2="413.6" stroke="#3A4352" strokeWidth="1" />
            <line x1="269.5" y1="380.6" x2="303.8" y2="400.4" stroke="#3A4352" strokeWidth="1" />
            <line x1="269.5" y1="367.4" x2="303.8" y2="387.2" stroke="#3A4352" strokeWidth="1" />
            <polygon points="448.6,470.8 402.9,497.2 402.9,462.0 448.6,435.6" fill="#131A26" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="334.3,457.6 402.9,497.2 402.9,462.0 334.3,422.4" fill="#0F151F" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="380.0,396.0 448.6,435.6 402.9,462.0 334.3,422.4" fill="#1A2232" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <ellipse cx="374.3" cy="419.1" rx="18.9" ry="10.9" fill="#0E131C" stroke="#5B6575" strokeWidth="1" />
            <ellipse cx="408.6" cy="438.9" rx="18.9" ry="10.9" fill="#0E131C" stroke="#5B6575" strokeWidth="1" />
            <polygon points="235.2,462.0 208.5,477.4 208.5,451.0 235.2,435.6" fill="#131A26" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="181.9,462.0 208.5,477.4 208.5,451.0 181.9,435.6" fill="#0F151F" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="208.5,420.2 235.2,435.6 208.5,451.0 181.9,435.6" fill="#1A2232" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <line x1="322.9" y1="419.1" x2="361.0" y2="441.1" stroke="var(--bz-accent)" strokeWidth="1.6" />
            <line x1="221.9" y1="453.2" x2="286.7" y2="415.8" stroke="var(--bz-accent)" strokeWidth="1.6" />
            <circle cx="300.0" cy="363.0" r="4" fill="var(--bz-accent)" />
        </>
    ),
    2: (
        <>
            <polygon points="490.5,385.0 300.0,495.0 300.0,484.0 490.5,374.0" fill="#0E131C" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="109.5,385.0 300.0,495.0 300.0,484.0 109.5,374.0" fill="#0B1019" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="300.0,264.0 490.5,374.0 300.0,484.0 109.5,374.0" fill="#121926" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <line x1="319.1" y1="275.0" x2="128.5" y2="385.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="280.9" y1="275.0" x2="471.5" y2="385.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="338.1" y1="286.0" x2="147.6" y2="396.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="261.9" y1="286.0" x2="452.4" y2="396.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="357.2" y1="297.0" x2="166.6" y2="407.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="242.8" y1="297.0" x2="433.4" y2="407.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="376.2" y1="308.0" x2="185.7" y2="418.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="223.8" y1="308.0" x2="414.3" y2="418.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="395.3" y1="319.0" x2="204.7" y2="429.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="204.7" y1="319.0" x2="395.3" y2="429.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="414.3" y1="330.0" x2="223.8" y2="440.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="185.7" y1="330.0" x2="376.2" y2="440.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="433.4" y1="341.0" x2="242.8" y2="451.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="166.6" y1="341.0" x2="357.2" y2="451.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="452.4" y1="352.0" x2="261.9" y2="462.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="147.6" y1="352.0" x2="338.1" y2="462.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="471.5" y1="363.0" x2="280.9" y2="473.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="128.5" y1="363.0" x2="319.1" y2="473.0" stroke="#1B2230" strokeWidth="0.8" />
            <polygon points="292.4,325.6 254.3,347.6 254.3,281.6 292.4,259.6" fill="#151C29" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="227.6,332.2 254.3,347.6 254.3,281.6 227.6,266.2" fill="#101722" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="265.7,244.2 292.4,259.6 254.3,281.6 227.6,266.2" fill="#1A2232" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <line x1="230.5" y1="325.1" x2="251.4" y2="337.1" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.95" />
            <line x1="230.5" y1="314.1" x2="251.4" y2="326.1" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.55" />
            <line x1="230.5" y1="303.1" x2="251.4" y2="315.1" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.85" />
            <line x1="230.5" y1="292.1" x2="251.4" y2="304.1" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.4" />
            <line x1="230.5" y1="281.1" x2="251.4" y2="293.1" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.75" />
            <polygon points="334.3,349.8 296.2,371.8 296.2,305.8 334.3,283.8" fill="#151C29" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="269.5,356.4 296.2,371.8 296.2,305.8 269.5,290.4" fill="#101722" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="307.6,268.4 334.3,283.8 296.2,305.8 269.5,290.4" fill="#1A2232" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <line x1="272.4" y1="349.2" x2="293.3" y2="361.3" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.55" />
            <line x1="272.4" y1="338.2" x2="293.3" y2="350.3" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.85" />
            <line x1="272.4" y1="327.2" x2="293.3" y2="339.3" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.4" />
            <line x1="272.4" y1="316.2" x2="293.3" y2="328.3" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.75" />
            <line x1="272.4" y1="305.2" x2="293.3" y2="317.3" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.95" />
            <polygon points="376.2,374.0 338.1,396.0 338.1,330.0 376.2,308.0" fill="#151C29" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="311.4,380.6 338.1,396.0 338.1,330.0 311.4,314.6" fill="#101722" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="349.5,292.6 376.2,308.0 338.1,330.0 311.4,314.6" fill="#1A2232" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <line x1="314.3" y1="373.4" x2="335.2" y2="385.6" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.85" />
            <line x1="314.3" y1="362.4" x2="335.2" y2="374.6" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.4" />
            <line x1="314.3" y1="351.4" x2="335.2" y2="363.6" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.75" />
            <line x1="314.3" y1="340.4" x2="335.2" y2="352.6" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.95" />
            <line x1="314.3" y1="329.4" x2="335.2" y2="341.6" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.55" />
            <polygon points="418.1,398.2 380.0,420.2 380.0,354.2 418.1,332.2" fill="#151C29" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="353.3,404.8 380.0,420.2 380.0,354.2 353.3,338.8" fill="#101722" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="391.5,316.8 418.1,332.2 380.0,354.2 353.3,338.8" fill="#1A2232" stroke="#3A4352" strokeWidth="1" strokeLinejoin="round" />
            <line x1="356.2" y1="397.7" x2="377.2" y2="409.7" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.4" />
            <line x1="356.2" y1="386.7" x2="377.2" y2="398.7" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.75" />
            <line x1="356.2" y1="375.7" x2="377.2" y2="387.7" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.95" />
            <line x1="356.2" y1="364.7" x2="377.2" y2="376.7" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.55" />
            <line x1="356.2" y1="353.7" x2="377.2" y2="365.7" stroke="var(--bz-accent)" strokeWidth="2.2" opacity="0.85" />
            <circle cx="300.0" cy="264.0" r="4" fill="var(--bz-accent)" />
        </>
    ),
    3: (
        <>
            <polygon points="490.5,286.0 300.0,396.0 300.0,385.0 490.5,275.0" fill="#0E131C" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="109.5,286.0 300.0,396.0 300.0,385.0 109.5,275.0" fill="#0B1019" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="300.0,165.0 490.5,275.0 300.0,385.0 109.5,275.0" fill="#121926" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <line x1="319.1" y1="176.0" x2="128.5" y2="286.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="280.9" y1="176.0" x2="471.5" y2="286.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="338.1" y1="187.0" x2="147.6" y2="297.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="261.9" y1="187.0" x2="452.4" y2="297.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="357.2" y1="198.0" x2="166.6" y2="308.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="242.8" y1="198.0" x2="433.4" y2="308.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="376.2" y1="209.0" x2="185.7" y2="319.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="223.8" y1="209.0" x2="414.3" y2="319.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="395.3" y1="220.0" x2="204.7" y2="330.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="204.7" y1="220.0" x2="395.3" y2="330.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="414.3" y1="231.0" x2="223.8" y2="341.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="185.7" y1="231.0" x2="376.2" y2="341.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="433.4" y1="242.0" x2="242.8" y2="352.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="166.6" y1="242.0" x2="357.2" y2="352.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="452.4" y1="253.0" x2="261.9" y2="363.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="147.6" y1="253.0" x2="338.1" y2="363.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="471.5" y1="264.0" x2="280.9" y2="374.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="128.5" y1="264.0" x2="319.1" y2="374.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="300.0" y1="217.4" x2="357.2" y2="250.4" stroke="#4A5568" strokeWidth="1.2" />
            <line x1="357.2" y1="250.4" x2="414.3" y2="283.4" stroke="#4A5568" strokeWidth="1.2" />
            <line x1="233.3" y1="255.9" x2="290.5" y2="288.9" stroke="#4A5568" strokeWidth="1.2" />
            <line x1="290.5" y1="288.9" x2="347.6" y2="321.9" stroke="#4A5568" strokeWidth="1.2" />
            <line x1="300.0" y1="217.4" x2="233.3" y2="255.9" stroke="#4A5568" strokeWidth="1.2" />
            <line x1="357.2" y1="250.4" x2="290.5" y2="288.9" stroke="#4A5568" strokeWidth="1.2" />
            <line x1="414.3" y1="283.4" x2="347.6" y2="321.9" stroke="#4A5568" strokeWidth="1.2" />
            <line x1="233.3" y1="255.9" x2="208.5" y2="303.2" stroke="#4A5568" strokeWidth="1.2" />
            <line x1="290.5" y1="288.9" x2="208.5" y2="303.2" stroke="#4A5568" strokeWidth="1.2" />
            <line x1="290.5" y1="288.9" x2="265.7" y2="336.2" stroke="#4A5568" strokeWidth="1.2" />
            <line x1="347.6" y1="321.9" x2="265.7" y2="336.2" stroke="#4A5568" strokeWidth="1.2" />
            <polygon points="315.2,217.8 300.0,226.6 300.0,209.0 315.2,200.2" fill="#1A2232" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="284.8,217.8 300.0,226.6 300.0,209.0 284.8,200.2" fill="#151C29" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="300.0,191.4 315.2,200.2 300.0,209.0 284.8,200.2" fill="#25304A" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="372.4,250.8 357.2,259.6 357.2,242.0 372.4,233.2" fill="#1A2232" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="341.9,250.8 357.2,259.6 357.2,242.0 341.9,233.2" fill="#151C29" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="357.2,224.4 372.4,233.2 357.2,242.0 341.9,233.2" fill="#25304A" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="429.6,283.8 414.3,292.6 414.3,275.0 429.6,266.2" fill="#1A2232" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="399.1,283.8 414.3,292.6 414.3,275.0 399.1,266.2" fill="#151C29" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="414.3,257.4 429.6,266.2 414.3,275.0 399.1,266.2" fill="#25304A" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="248.6,256.3 233.3,265.1 233.3,247.5 248.6,238.7" fill="#1A2232" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="218.1,256.3 233.3,265.1 233.3,247.5 218.1,238.7" fill="#151C29" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="233.3,229.9 248.6,238.7 233.3,247.5 218.1,238.7" fill="#25304A" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="305.7,289.3 290.5,298.1 290.5,280.5 305.7,271.7" fill="#1A2232" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="275.2,289.3 290.5,298.1 290.5,280.5 275.2,271.7" fill="#151C29" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="290.5,262.9 305.7,271.7 290.5,280.5 275.2,271.7" fill="#25304A" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="362.9,322.3 347.6,331.1 347.6,313.5 362.9,304.7" fill="#1A2232" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="332.4,322.3 347.6,331.1 347.6,313.5 332.4,304.7" fill="#151C29" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="347.6,295.9 362.9,304.7 347.6,313.5 332.4,304.7" fill="#25304A" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="223.8,303.6 208.5,312.4 208.5,294.8 223.8,286.0" fill="#1A2232" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="193.3,303.6 208.5,312.4 208.5,294.8 193.3,286.0" fill="#151C29" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="208.5,277.2 223.8,286.0 208.5,294.8 193.3,286.0" fill="#25304A" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="280.9,336.6 265.7,345.4 265.7,327.8 280.9,319.0" fill="#1A2232" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="250.5,336.6 265.7,345.4 265.7,327.8 250.5,319.0" fill="#151C29" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="265.7,310.2 280.9,319.0 265.7,327.8 250.5,319.0" fill="#25304A" stroke="#4A5568" strokeWidth="1" strokeLinejoin="round" />
            <circle cx="300.0" cy="165.0" r="4" fill="var(--bz-accent)" />
        </>
    ),
    4: (
        <>
            <polygon points="490.5,187.0 300.0,297.0 300.0,286.0 490.5,176.0" fill="#0E131C" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="109.5,187.0 300.0,297.0 300.0,286.0 109.5,176.0" fill="#0B1019" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <polygon points="300.0,66.0 490.5,176.0 300.0,286.0 109.5,176.0" fill="#121926" stroke="#2E3644" strokeWidth="1" strokeLinejoin="round" />
            <line x1="319.1" y1="77.0" x2="128.5" y2="187.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="280.9" y1="77.0" x2="471.5" y2="187.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="338.1" y1="88.0" x2="147.6" y2="198.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="261.9" y1="88.0" x2="452.4" y2="198.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="357.2" y1="99.0" x2="166.6" y2="209.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="242.8" y1="99.0" x2="433.4" y2="209.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="376.2" y1="110.0" x2="185.7" y2="220.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="223.8" y1="110.0" x2="414.3" y2="220.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="395.3" y1="121.0" x2="204.7" y2="231.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="204.7" y1="121.0" x2="395.3" y2="231.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="414.3" y1="132.0" x2="223.8" y2="242.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="185.7" y1="132.0" x2="376.2" y2="242.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="433.4" y1="143.0" x2="242.8" y2="253.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="166.6" y1="143.0" x2="357.2" y2="253.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="452.4" y1="154.0" x2="261.9" y2="264.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="147.6" y1="154.0" x2="338.1" y2="264.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="471.5" y1="165.0" x2="280.9" y2="275.0" stroke="#1B2230" strokeWidth="0.8" />
            <line x1="128.5" y1="165.0" x2="319.1" y2="275.0" stroke="#1B2230" strokeWidth="0.8" />
            <polygon points="338.1,108.9 311.4,124.3 311.4,118.8 338.1,103.4" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.50" strokeOpacity="0.8" />
            <polygon points="273.3,102.3 311.4,124.3 311.4,118.8 273.3,96.8" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.50" strokeOpacity="0.8" />
            <polygon points="300.0,81.4 338.1,103.4 311.4,118.8 273.3,96.8" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.50" strokeOpacity="0.8" />
            <polygon points="399.1,144.1 372.4,159.5 372.4,154.0 399.1,138.6" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.33" strokeOpacity="0.8" />
            <polygon points="334.3,137.5 372.4,159.5 372.4,154.0 334.3,132.0" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.33" strokeOpacity="0.8" />
            <polygon points="361.0,116.6 399.1,138.6 372.4,154.0 334.3,132.0" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.33" strokeOpacity="0.8" />
            <polygon points="444.8,179.3 418.1,194.7 418.1,189.2 444.8,173.8" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.47" strokeOpacity="0.8" />
            <polygon points="380.0,172.7 418.1,194.7 418.1,189.2 380.0,167.2" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.47" strokeOpacity="0.8" />
            <polygon points="406.7,151.8 444.8,173.8 418.1,189.2 380.0,167.2" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.47" strokeOpacity="0.8" />
            <polygon points="280.9,150.7 254.3,166.1 254.3,160.6 280.9,145.2" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.28" strokeOpacity="0.8" />
            <polygon points="216.2,144.1 254.3,166.1 254.3,160.6 216.2,138.6" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.28" strokeOpacity="0.8" />
            <polygon points="242.8,123.2 280.9,145.2 254.3,160.6 216.2,138.6" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.28" strokeOpacity="0.8" />
            <polygon points="345.7,183.7 319.1,199.1 319.1,193.6 345.7,178.2" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.52" strokeOpacity="0.8" />
            <polygon points="280.9,177.1 319.1,199.1 319.1,193.6 280.9,171.6" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.52" strokeOpacity="0.8" />
            <polygon points="307.6,156.2 345.7,178.2 319.1,193.6 280.9,171.6" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.52" strokeOpacity="0.8" />
            <polygon points="380.0,221.1 353.3,236.5 353.3,231.0 380.0,215.6" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.36" strokeOpacity="0.8" />
            <polygon points="315.2,214.5 353.3,236.5 353.3,231.0 315.2,209.0" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.36" strokeOpacity="0.8" />
            <polygon points="341.9,193.6 380.0,215.6 353.3,231.0 315.2,209.0" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.36" strokeOpacity="0.8" />
            <polygon points="246.7,196.9 220.0,212.3 220.0,206.8 246.7,191.4" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.44" strokeOpacity="0.8" />
            <polygon points="181.9,190.3 220.0,212.3 220.0,206.8 181.9,184.8" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.44" strokeOpacity="0.8" />
            <polygon points="208.5,169.4 246.7,191.4 220.0,206.8 181.9,184.8" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.44" strokeOpacity="0.8" />
            <polygon points="303.8,234.3 277.1,249.7 277.1,244.2 303.8,228.8" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.25" strokeOpacity="0.8" />
            <polygon points="239.0,227.7 277.1,249.7 277.1,244.2 239.0,222.2" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.25" strokeOpacity="0.8" />
            <polygon points="265.7,206.8 303.8,228.8 277.1,244.2 239.0,222.2" fill="var(--bz-accent)" stroke="var(--bz-accent)" strokeWidth="1" strokeLinejoin="round" fillOpacity="0.25" strokeOpacity="0.8" />
            <circle cx="300.0" cy="66.0" r="4" fill="var(--bz-accent)" />
        </>
    ),
}

// The wattplane label at the top of the spine.
export const WATTPLANE_LABEL = (
    <>
        <text x="316" y="46" fontSize="15" fontWeight="600" fill="var(--bz-ink)">wattplane</text>
        <text x="316" y="64" fontSize="12" fill="var(--bz-accent-soft)">power management through every layer</text>
    </>
)
