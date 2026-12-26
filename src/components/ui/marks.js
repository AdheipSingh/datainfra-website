import { BoltIcon, ChipIcon, NodesIcon, PlayIcon, CheckIcon, GearIcon } from "./Icons"

/**
 * One icon and one color for each layer and each stage. Every page takes them
 * from here, so the same thing looks the same wherever it appears, and no
 * page marks a layer or a stage with a number.
 *
 * `tone` is a class from custom.css. It only sets two variables, --tone and
 * --tone-wash; the element that carries it decides what to color with them.
 *
 * The first four stages take the color of the row of the home drawing they
 * belong to: bring-up is bare metal, connect is network and platform, power
 * is GPU power control, and prove runs real workloads. Operate comes after
 * the build and has a color of its own.
 */

// The three layers of /services, by their id there.
export const LAYER_MARKS = {
    "bare-metal-and-gpu-systems": { Icon: ChipIcon, tone: "bz-tone--green" },
    "network-and-platform": { Icon: NodesIcon, tone: "bz-tone--blue" },
    "workloads": { Icon: PlayIcon, tone: "bz-tone--violet" },
}

// The five stages of /distributed-gpu-compute, by their id there.
export const STAGE_MARKS = {
    bringup: { Icon: ChipIcon, tone: "bz-tone--green" },
    connect: { Icon: NodesIcon, tone: "bz-tone--blue" },
    power: { Icon: BoltIcon, tone: "bz-tone--amber" },
    prove: { Icon: CheckIcon, tone: "bz-tone--violet" },
    operate: { Icon: GearIcon, tone: "bz-tone--rose" },
}
