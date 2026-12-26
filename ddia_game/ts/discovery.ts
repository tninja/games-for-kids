// A lesson is available after changing a real simulator control, or by explicit
// study-first choice. Completed checkpoints are never hidden from returning players.
export function shouldRevealLesson(
  ids: readonly string[], completed: readonly string[], explored: ReadonlySet<string>,
): boolean {
  return !ids.length || ids.some(id => completed.includes(id)) || explored.has(ids[0]);
}

export function discoveryPrompt(zh: boolean): string {
  return `<div class="primer" id="discovery-prompt">
    <h2>${zh ? "先探索，再解释" : "Explore before the explanation"}</h2>
    <p>${zh ? "先观察下方的初始指标。预测改变一个参数会让哪个指标变好、哪个变差，然后修改右侧控制项并比较结果。试过后解锁讲义和概念题。" : "Observe the baseline metrics below. Predict which metric improves and which worsens, then change one control and compare the result. The lesson and checkpoints unlock after your experiment."}</p>
    <button data-action="discoveryControls" class="jump-btn">${zh ? "前往实验控制项" : "Go to experiment controls"}</button>
    <button data-action="discoveryStudy" class="reference">${zh ? "我想先学习讲义" : "Study the lesson first"}</button>
  </div>`;
}
