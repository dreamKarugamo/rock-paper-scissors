import { useState } from "react";
import styles from "./App.module.css";

type HandShape = "rock" | "scissors" | "paper";

function App() {
    const [result, setResult] = useState<string | null>(null);
    const [yourHand, setYourHand] = useState<HandShape | null>(null);
    const [cpuHand, setCpuHand] = useState<HandShape | null>(null);

    const playJanken = (myHand: HandShape) => {
        if (result !== null) return;

        setYourHand(myHand);

        const hand: HandShape[] = ["rock", "scissors", "paper"];
        const randomIndex = Math.floor(Math.random() * hand.length);
        const randomCpuHand = hand[randomIndex];
        setCpuHand(randomCpuHand);

        if (myHand === randomCpuHand) {
            setResult("引き分けです");
        } else if (
            (myHand === "rock" && randomCpuHand === "scissors") ||
            (myHand === "scissors" && randomCpuHand === "paper") ||
            (myHand === "paper" && randomCpuHand === "rock")
        ) {
            setResult("あなたの勝ちです");
        } else {
            setResult("あなたの負けです");
        }
    };

    const resetGame = () => {
        setYourHand(null);
        setCpuHand(null);
        setResult(null);
    };

    const getResultColor = () => {
        if (result === "あなたの勝ちです") return "#4caf50";
        if (result === "あなたの負けです") return "#ff5252";
        return "#ffd740";
    };

    const getHandLabel = (hand: HandShape) => {
        if (hand === "rock") return { text: "グー", emoji: "✊" };
        if (hand === "scissors") return { text: "チョキ", emoji: "✌️" };
        return { text: "パー", emoji: "✋" };
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>じゃんけんバトル</h1>

                <p
                    style={{
                        color: "#aaaaaa",
                        marginBottom: "16px",
                        fontSize: "0.9rem",
                    }}
                >
                    {result ? "勝負あり！" : "出す手を選んでください"}
                </p>

                <div className={styles.buttonArea}>
                    <button
                        onClick={() => playJanken("rock")}
                        className={`${styles.jankenBtn} ${yourHand === "rock" ? styles.active : ""}`}
                    >
                        <span className={styles.emoji}>✊</span>
                        <span>グー</span>
                    </button>
                    <button
                        onClick={() => playJanken("scissors")}
                        className={`${styles.jankenBtn} ${yourHand === "scissors" ? styles.active : ""}`}
                    >
                        <span className={styles.emoji}>✌️</span>
                        <span>チョキ</span>
                    </button>
                    <button
                        onClick={() => playJanken("paper")}
                        className={`${styles.jankenBtn} ${yourHand === "paper" ? styles.active : ""}`}
                    >
                        <span className={styles.emoji}>✋</span>
                        <span>パー</span>
                    </button>
                </div>

                {yourHand && cpuHand && result && (
                    <div className={styles.resultArea}>
                        <div className={styles.versusGrid}>
                            <div className={styles.handDisplay}>
                                <div
                                    style={{
                                        fontSize: "0.8rem",
                                        color: "#888888",
                                        marginBottom: "4px",
                                    }}
                                >
                                    あなた
                                </div>
                                <div style={{ fontSize: "1.8rem" }}>
                                    {getHandLabel(yourHand).emoji}
                                </div>
                                <div
                                    style={{
                                        fontWeight: "bold",
                                        fontSize: "0.9rem",
                                    }}
                                >
                                    {getHandLabel(yourHand).text}
                                </div>
                            </div>

                            <div
                                style={{
                                    fontWeight: "bold",
                                    color: "#555555",
                                    padding: "0 10px",
                                }}
                            >
                                VS
                            </div>

                            <div className={styles.handDisplay}>
                                <div
                                    style={{
                                        fontSize: "0.8rem",
                                        color: "#888888",
                                        marginBottom: "4px",
                                    }}
                                >
                                    あいて
                                </div>
                                <div style={{ fontSize: "1.8rem" }}>
                                    {getHandLabel(cpuHand).emoji}
                                </div>
                                <div
                                    style={{
                                        fontWeight: "bold",
                                        fontSize: "0.9rem",
                                    }}
                                >
                                    {getHandLabel(cpuHand).text}
                                </div>
                            </div>
                        </div>

                        <h2
                            style={{
                                fontSize: "2rem",
                                fontWeight: "bold",
                                color: getResultColor(),
                                margin: "10px 0",
                            }}
                        >
                            {result}
                        </h2>

                        <button onClick={resetGame} className={styles.resetBtn}>
                            もう一度挑戦する
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
