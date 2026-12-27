import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import {
  ChevronLeft,
  Check,
  ChevronDown,
  RotateCcw,
  Volume2,
  CheckCircle2,
  Copy,
  Terminal,
} from "lucide-react";
import { Button } from "./ui/button";
import { FluidHoverHighlight } from "./ui/fluid-hover-highlight";
import { useFluidHover } from "./ui/hooks/use-fluid-hover";
import originalBrief from "./brief.md";
import translatedBrief from "./brief.zh-CN.md";
import { zh, t } from "./locale.js";
import coffeeOrder from "./audio/coffee-please.mp3";
import coffee from "./art/coffee.png";
import tea from "./art/tea.png";
import water from "./art/water.png";
const images = { Kōhī: coffee, Ocha: tea, Mizu: water };

const levels = ["Beginner", "Basic", "Conversational"];
const topics = ["Cafés", "Restaurants", "Shopping", "Transit"];
const times = ["2 min", "5 min", "10 min"];
const drinks = ["Kōhī", "Ocha", "Mizu"];
const words = { Kōhī: "coffee", Ocha: "tea", Mizu: "water" };
const sound = {
  Kōhī: "コーヒーをください。",
  Ocha: "お茶をください。",
  Mizu: "水をください。",
};
const phrase = "Kōhī o kudasai";
const syllables = "kō · hī · o · ku · da · sa · i";
const lessons = {
  Restaurants: ["Ask for the menu", "Menyū o kudasai", "A menu, please."],
  Shopping: ["Ask for the price", "Ikura desu ka?", "How much is it?"],
  Transit: [
    "Find the station",
    "Eki wa doko desu ka?",
    "Where is the station?",
  ],
  tea: ["Order tea", "Ocha o kudasai", "Tea, please."],
  takeaway: ["Coffee to go", "Mochikaeri de", "To go, please."],
};
const variantName = (withSkill) =>
  withSkill ? t("With skill") : t("Without skill");

function Action({ children, onClick, secondary = false, ...props }) {
  return (
    <Button
      type="button"
      className={secondary ? "secondary" : "action"}
      onClick={onClick}
      {...props}
    >
      {children}
    </Button>
  );
}

function Choices({ items, selected = [], onPick, label, mode, wrong }) {
  const ref = useRef(null);
  const hover = useFluidHover(ref, {
    axis: mode === "answers" ? "y" : "xy",
    nearest: mode !== "answers",
    gapClick: false,
  });
  return (
    <div
      className={"choices " + mode}
      role="group"
      aria-label={label}
      ref={ref}
      {...hover.handlers}
    >
      <FluidHoverHighlight hover={hover} className="hilite" />
      {items.map((s, i) => (
        <button
          ref={(el) => hover.registerItem(i, el)}
          key={s}
          type="button"
          aria-pressed={mode === "answers" ? undefined : selected.includes(s)}
          className={wrong === s ? "miss" : ""}
          onClick={() => onPick(s, i)}
        >
          {selected.includes(s) && mode !== "levels" && (
            <Check size={16} strokeWidth={3} />
          )}
          {t(s)}
        </button>
      ))}
    </div>
  );
}

function Preference({ name, values, value, onChange }) {
  return (
    <label className="preference">
      <select
        aria-label={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {values.map((v) => (
          <option key={v} value={v}>
            {t(v)}
          </option>
        ))}
      </select>
      <ChevronDown size={15} />
    </label>
  );
}

function Kissa({ withSkill, restart, playback }) {
  const entry = withSkill ? "learn" : "setup";
  const [screen, setScreen] = useState(entry);
  const [level, setLevel] = useState(levels[0]);
  const [interest, setInterest] = useState([topics[0]]);
  const [goal, setGoal] = useState(withSkill ? null : times[1]);
  const [wrong, setWrong] = useState(null);
  const spoken = playback.side === withSkill ? playback.word : "";
  const editing = screen === "editGoal";
  const [attempt, setAttempt] = useState(false);
  const [history, setHistory] = useState([]);
  const body = useRef(null);
  const first = useRef(true);
  const next = interest.find((s) => s !== "Cafés");
  const restaurant =
    interest.includes("Restaurants") && !interest.includes("Cafés");
  const [later, japanese, english] =
    lessons[next ?? (withSkill ? "tea" : "takeaway")];
  const complete = ["success", "plan", "finish"].includes(screen);
  const checking = screen === "order";
  const harder = level !== levels[0];
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    body.current.scrollTop = 0;
    body.current.focus({ preventScroll: true });
  }, [screen]);
  function play() {
    playback.play(withSkill);
  }
  function stopAudio() {
    if (playback.side === withSkill) playback.stop();
  }
  function go(target) {
    stopAudio();
    setWrong(null);
    setAttempt(false);
    setHistory((h) => [...h, screen]);
    setScreen(target);
  }
  function back() {
    stopAudio();
    setScreen(history.at(-1));
    setHistory((h) => h.slice(0, -1));
    setWrong(null);
    setAttempt(false);
  }
  function toggle(t) {
    setInterest((list) =>
      list.includes(t)
        ? list.length === 1
          ? list
          : list.filter((i) => i !== t)
        : [...list, t],
    );
  }
  function answer(_, i) {
    const word = answerWords[i];
    if (word !== "Kōhī") {
      setWrong(word);
      if (!withSkill) play();
      return;
    }
    go("success");
    if (!withSkill) play();
  }
  function save(t) {
    setGoal(t);
    if (editing) back();
    else go("plan");
  }
  const answerWords = withSkill ? ["Mizu", "Kōhī", "Ocha"] : drinks;
  const choices = answerWords.map((w) =>
    level === "Conversational"
      ? sound[w]
      : withSkill || harder
        ? w + " o kudasai"
        : w,
  );
  const listen = (
    <button
      className="listen"
      aria-label={withSkill ? t("Listen") : t("Hear it again")}
      onClick={play}
    >
      <Volume2 size={17} />
    </button>
  );
  const voiceText = (
    <span className="said">
      {phrase.split(" ").map((word, i) => (
        <span className={spoken === word ? "speaking" : ""} key={word}>
          {i ? " " : ""}
          {word}
        </span>
      ))}
    </span>
  );
  const pron = (
    <span className="pron" role="status">
      {spoken === syllables ? t("Sound it out: ") + spoken : ""}
    </span>
  );
  const time = (
    <>
      <h3>{t("Daily practice")}</h3>
      <Choices
        label={t("Daily practice")}
        mode="times"
        items={times}
        selected={[goal]}
        onPick={(s) => (withSkill ? save(s) : setGoal(s))}
      />
    </>
  );
  const sceneDrink =
    wrong || (screen === "next" && withSkill && !next ? "Ocha" : "Kōhī");
  const heading = {
    setup: "Your preferences",
    learn: "Learn the phrase",
    order: "Order at the counter",
    success: "Coffee ordered",
    recall: "Try from memory",
    goal: "Set a goal",
    editGoal: "Edit daily goal",
    plan: "Your plan",
    next: "Next lesson",
    finish: "Practice saved",
    again: "Practice again",
  }[screen];
  return (
    <section
      className="phone"
      aria-label={variantName(withSkill)}
      data-stage={screen}
    >
      <header>
        {history.length > 0 ? (
          <button className="icon" aria-label={t("Go back")} onClick={back}>
            <ChevronLeft size={18} />
          </button>
        ) : (
          <span />
        )}
        <div className="brand">
          <span className="flag" />
          Kissa
        </div>
        <button
          className="icon"
          onClick={restart}
          title={t("Restart")}
          aria-label={t("Restart") + " " + variantName(withSkill)}
        >
          <RotateCcw size={15} />
        </button>
      </header>
      <div
        ref={body}
        className="screen"
        tabIndex="-1"
        role="group"
        aria-label={t(heading)}
      >
        {screen === "learn" && withSkill && (
          <div className="prefs">
            <Preference
              name={t("Japanese level")}
              values={["Beginner", "I know some Japanese"]}
              value={harder ? "I know some Japanese" : "Beginner"}
              onChange={(s) => {
                setLevel(s === "Beginner" ? levels[0] : levels[1]);
                if (s !== "Beginner") go("order");
              }}
            />
            <Preference
              name={t("Interest")}
              values={topics.slice(0, 2)}
              value={interest[0]}
              onChange={(s) => setInterest([s])}
            />
          </div>
        )}
        <div className="still">
          <img
            key={sceneDrink}
            src={images[sceneDrink]}
            alt={t(words[sceneDrink])}
            draggable="false"
          />
          {complete && (
            <CheckCircle2
              className="served"
              size={26}
              fill="#31b568"
              color="white"
              strokeWidth={2.25}
            />
          )}
        </div>
        <div key={screen} className={"content " + screen}>
          {screen === "setup" && (
            <>
              <h2>{t("Order coffee in Japanese")}</h2>
              <p>{t("A quick lesson for your trip to Tokyo.")}</p>
              <h3>{t("Japanese level")}</h3>
              <Choices
                mode="levels"
                items={levels}
                label={t("Japanese level")}
                selected={[level]}
                onPick={setLevel}
              />
              <h3>{t("Interests")}</h3>
              <Choices
                items={topics}
                mode="interests"
                label={t("Tokyo interests")}
                selected={interest}
                onPick={toggle}
              />
              <footer>
                <Action
                  onClick={() => {
                    go(harder ? "order" : "learn");
                    if (!harder) play();
                  }}
                >
                  {t("Start my café lesson")}
                </Action>
              </footer>
            </>
          )}
          {screen === "learn" && (
            <>
              <div className="eyebrow">
                {restaurant
                  ? t("After your meal")
                  : withSkill
                    ? t("At the café")
                    : t("Listen and repeat")}
              </div>
              <h2 lang="ja">コーヒーをください</h2>
              <div className="spoken">
                {voiceText}
                {listen}
              </div>
              <p className="translation">{t("Coffee, please.")}</p>
              {pron}
              <p className="tip">
                {withSkill
                  ? t("Hold both long vowels in kōhī.")
                  : t("Repeat the phrase out loud.")}
              </p>
              <footer>
                <Action onClick={() => go("order")}>
                  {withSkill ? t("Try it") : t("Try ordering")}
                </Action>
              </footer>
            </>
          )}
          {checking && (
            <>
              <div className="eyebrow">
                {restaurant ? t("After your meal") : t("At the counter")}
              </div>
              <h2>
                {withSkill
                  ? t("What would you like?")
                  : t("Ask for coffee, please.")}
              </h2>
              <p className="prompt">
                {withSkill || harder ? t("Order a coffee.") : "_____ o kudasai"}
              </p>
              <Choices
                label={t("Your order")}
                mode="answers"
                items={choices}
                onPick={answer}
                wrong={wrong && choices[answerWords.indexOf(wrong)]}
              />
              <div role="status" className="feedback">
                {wrong && (
                  <>
                    {zh
                      ? `${wrong} 是${t(words[wrong])}。`
                      : `${wrong} means ${words[wrong]}. `}
                    {withSkill || spoken === syllables
                      ? t("Look for kōhī. Try again.")
                      : t("Listen for kōhī. Try again.")}
                  </>
                )}
              </div>
            </>
          )}
          {screen === "success" && (
            <>
              <div className="eyebrow good">{t("Correct")}</div>
              <h2>{t("You ordered coffee.")}</h2>
              <div className="phraseLine">
                {voiceText}
                <button
                  className="icon"
                  aria-label={t("Hear the order")}
                  onClick={play}
                >
                  <Volume2 size={17} />
                </button>
              </div>
              {pron}
              {withSkill ? (
                <p className="challengeTip">
                  {t("Now try saying it without the words.")}
                </p>
              ) : (
                time
              )}
              <footer>
                <Action onClick={() => (withSkill ? go("recall") : save(goal))}>
                  {withSkill ? t("Try without hints") : t("Save daily goal")}
                </Action>
              </footer>
            </>
          )}
          {screen === "recall" && (
            <>
              <div className="eyebrow">{t("From memory")}</div>
              <h2>{t("“Coffee, please.”")}</h2>
              <p>{t("Can you say it in Japanese?")}</p>
              <div className="hiddenPhrase" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <footer>
                <Action onClick={() => go("goal")}>{t("Show answer")}</Action>
              </footer>
            </>
          )}
          {(screen === "goal" || editing) && (
            <>
              <div className="eyebrow">
                {editing ? t("Daily practice") : t("How close were you?")}
              </div>
              {!editing && (
                <>
                  <h2 lang="ja">コーヒーをください</h2>
                  <div className="spoken">
                    {voiceText}
                    {listen}
                  </div>
                  {pron}
                </>
              )}
              {!editing && (
                <button className="text" onClick={() => go("recall")}>
                  {t("Try again")}
                </button>
              )}
              {time}
              <footer>
                <Action secondary onClick={() => save(null)}>
                  {editing && goal ? t("Remove goal") : t("Skip for now")}
                </Action>
              </footer>
            </>
          )}
          {screen === "plan" && (
            <>
              <div className="eyebrow good">{t("Lesson complete")}</div>
              <h2>
                {goal
                  ? zh
                    ? "每天练 " + t(goal)
                    : goal.split(" ")[0] + " minutes a day"
                  : t("Practice at your pace")}
              </h2>
              {withSkill && (
                <button className="text" onClick={() => go("editGoal")}>
                  {goal ? t("Change") : t("Choose a goal")}
                </button>
              )}
              <div className="nextCard">
                <strong>
                  {zh ? "下一课" : "Up next"} · {t(later)}
                </strong>
                <p>
                  {next
                    ? t("Review your order, then try a new phrase.")
                    : withSkill
                      ? t("Order coffee from memory, then try tea.")
                      : t("Review your order and ask for it to go.")}
                </p>
              </div>
              <footer>
                <Action onClick={() => go(withSkill ? "again" : "next")}>
                  {withSkill ? t("Start practice") : t("Start next lesson")}
                </Action>
                {!withSkill && (
                  <Action secondary onClick={() => go("finish")}>
                    {t("Finish for today")}
                  </Action>
                )}
              </footer>
            </>
          )}
          {screen === "again" && (
            <>
              <div className="eyebrow">{t("Quick review")}</div>
              <h2>{t("Say “Coffee, please” in Japanese.")}</h2>
              {attempt && <p className="translation">{phrase}</p>}
              <footer>
                <Action
                  onClick={() => (attempt ? go("next") : setAttempt(true))}
                >
                  {attempt ? t("Continue") : t("Show answer")}
                </Action>
              </footer>
            </>
          )}
          {screen === "next" && (
            <>
              <div className="eyebrow">{later}</div>
              <h2>{japanese}</h2>
              <p className="translation">{t(english)}</p>
              <footer>
                <Action onClick={() => go("finish")}>
                  {t("Finish for today")}
                </Action>
              </footer>
            </>
          )}
          {screen === "finish" && (
            <>
              <div className="eyebrow">
                {zh ? "练习完成" : "Practice complete"}
              </div>
              <h2>{t("See you tomorrow!")}</h2>
              <p>{t("Next time, try ordering coffee from memory.")}</p>
              <footer>
                <Action secondary onClick={() => go("learn")}>
                  {t("Review the phrase")}
                </Action>
              </footer>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function BuilderPrompt() {
  const brief = zh ? translatedBrief : originalBrief;
  const [status, setStatus] = useState("");
  const text = useRef(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(brief.trim());
      setStatus(t("Copied"));
    } catch {
      const range = document.createRange();
      range.selectNodeContents(text.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setStatus(t("Text selected. Use your device’s Copy command."));
    }
  }
  return (
    <div className="brief">
      <a
        className="language"
        lang={zh ? "en" : "zh-CN"}
        href={zh ? "?lang=en" : "?lang=zh"}
      >
        {zh ? "English" : "中文"}
      </a>
      <details onToggle={() => setStatus("")}>
        <summary>
          <Terminal size={19} aria-hidden="true" />
          <span>
            {t("Design onboarding for my Japanese learning app.")}
            <small>{t("Help beginners order coffee in Tokyo.")}</small>
          </span>
          <span className="expand">{t("Full prompt")}</span>
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <div className="brief-body">
          <p ref={text}>{brief.trim()}</p>
          <div className="brief-actions">
            <span role="status">{status}</span>
            <Button
              type="button"
              size="compact"
              className="copy"
              onClick={copy}
            >
              <Copy size={15} aria-hidden="true" /> {t("Copy prompt")}
            </Button>
          </div>
          <p>
            {t(
              "Two fresh AI chats got this brief. Only the second used the skill.",
            )}{" "}
            <a href="https://github.com/lumpinif/high-converting-onboarding/tree/main/demo">
              {t("See the original designs")}
            </a>
          </p>
        </div>
      </details>
    </div>
  );
}

// One player for both versions so the previous example never talks over a replay.
function useOrderPlayback() {
  const player = useRef(null);
  const active = useRef(null);
  const [cue, setCue] = useState({});

  function stop() {
    if (active.current) cancelAnimationFrame(active.current.frame);
    active.current = null;
    player.current.pause();
    setCue({});
  }

  function play(side) {
    stop();
    const audio = player.current;
    audio.currentTime = 0;
    const run = { word: "" };
    active.current = run;
    setCue({ side });
    function tick() {
      if (active.current !== run) return;
      if (audio.paused || audio.ended) {
        stop();
        return;
      }
      // Word onsets in the Hina recording, including the short lead-in.
      const t = audio.currentTime;
      const word = t < 0.56 ? "Kōhī" : t < 0.85 ? "o" : "kudasai";
      if (word !== run.word) {
        run.word = word;
        setCue({ side, word });
      }
      run.frame = requestAnimationFrame(tick);
    }
    audio.play().then(tick, () => {
      if (active.current !== run) return;
      active.current = null;
      setCue({ side, word: syllables });
    });
  }

  return { player, ...cue, play, stop };
}

function App() {
  const playback = useOrderPlayback();
  const [runs, reset] = useState([0, 0]);
  const [view, select] = useState(0);
  useEffect(() => {
    const key = (e) =>
      (document.documentElement.dataset.input =
        e.type === "keydown" ? "key" : "pointer");
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", key);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", key);
    };
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <h1 className="sr">
          {t("Compare two onboarding designs from one AI prompt.")}
        </h1>
        <audio ref={playback.player} src={coffeeOrder} preload="auto" />
        <BuilderPrompt />
        <nav aria-label={t("Choose a version")}>
          {[0, 1].map((i) => (
            <button
              key={i}
              aria-pressed={view === i}
              onClick={() => {
                playback.stop();
                select(i);
              }}
            >
              {variantName(i)}
            </button>
          ))}
        </nav>
        <div className="pair">
          {[0, 1].map((i) => (
            <div className={"version " + (i === view ? "view" : "")} key={i}>
              <div className="bar">{variantName(i)}</div>
              <Kissa
                key={runs[i]}
                withSkill={!!i}
                playback={playback}
                restart={() => {
                  if (playback.side === !!i) playback.stop();
                  reset((r) => r.map((x, k) => (k === i ? x + 1 : x)));
                }}
              />
            </div>
          ))}
        </div>
        <p className="credits">
          <a href="https://github.com/lumpinif/high-converting-onboarding">
            High-Converting Onboarding
          </a>{" "}
          {zh ? "灵感来自" : "· Inspired by"}{" "}
          <a href="https://x.com/manu_zurcher/status/2136436724754780363">
            {t("Manu Zürcher’s research")}
          </a>
        </p>
      </main>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
