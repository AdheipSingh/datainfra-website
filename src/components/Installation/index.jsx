import React from "react"
import styles from "./styles.module.css"
import Tabs from "@theme/Tabs"
import TabItem from "@theme/TabItem"
import TerminalWindow from "@site/src/components/TerminalWindow/index.jsx"

export default function Installation({ children }) {
    return (
        <div className={styles.main}>
            <div className={styles.titleRow}>
                {/* Title */}
                <h1 className={styles.title}>{children[0]}</h1>
            </div>

            <Tabs className={styles.tabs}>
                <TabItem className={styles.tab} value="helm" label="Helm" default>
                    <hr />
                    <TerminalWindow>{children[1]}</TerminalWindow>
                </TabItem>
            </Tabs>

        </div>
    )
}


// ** Styled Components
function Select({ children }) {
    return (
        <select className={styles.select}>
            {children}
        </select>
    )
}
